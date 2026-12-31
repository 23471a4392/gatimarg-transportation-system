import {
  generateSecureToken,
  hashPasscode,
  verifyPasscode,
  type HashedPasscodeRecord,
} from '../security/authCrypto';

export type DepotStaffRole = 'ceo' | 'admin' | 'manager' | 'conductor' | 'driver' | 'receptionist' | 'operator' | 'customer';

export interface DepotVaultAccount {
  id: string;
  displayName: string;
  role: DepotStaffRole;
  badgeNumber: string;
  passcodeHash: HashedPasscodeRecord;
  failedAttempts: number;
  lockedUntilMs: number | null;
}

export interface DepotSession {
  token: string;
  accountId: string;
  role: DepotStaffRole;
  issuedAtMs: number;
  expiresAtMs: number;
}

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000;
const SESSION_TTL_MS = 30 * 60 * 1000;

export class DepotSessionManager {
  private readonly accounts = new Map<string, DepotVaultAccount>();
  private activeSession: DepotSession | null = null;
  private readonly iterations: number;
  private readonly nowFn: () => number;

  constructor(options?: { iterations?: number; now?: () => number }) {
    this.iterations = options?.iterations ?? 10000;
    this.nowFn = options?.now ?? (() => Date.now());
  }

  public async registerAccount(params: {
    id: string;
    displayName: string;
    role: DepotStaffRole;
    badgeNumber: string;
    pin: string;
  }): Promise<DepotVaultAccount> {
    if (this.accounts.has(params.id)) {
      throw new Error(`Account ${params.id} already exists`);
    }
    const passcodeHash = await hashPasscode(params.pin, undefined, this.iterations);
    const account: DepotVaultAccount = {
      id: params.id,
      displayName: params.displayName.trim(),
      role: params.role,
      badgeNumber: params.badgeNumber.trim().toUpperCase(),
      passcodeHash,
      failedAttempts: 0,
      lockedUntilMs: null,
    };
    this.accounts.set(account.id, account);
    return { ...account };
  }

  public async unlock(accountId: string, pin: string): Promise<{ ok: boolean; session?: DepotSession; error?: string }> {
    const account = this.accounts.get(accountId);
    if (!account) {
      return { ok: false, error: 'Account not found' };
    }

    const now = this.nowFn();
    if (account.lockedUntilMs !== null && now < account.lockedUntilMs) {
      const remainingSec = Math.ceil((account.lockedUntilMs - now) / 1000);
      return { ok: false, error: `Account locked for ${remainingSec}s due to repeated failures` };
    }

    const valid = await verifyPasscode(pin, account.passcodeHash);
    if (!valid) {
      account.failedAttempts += 1;
      if (account.failedAttempts >= MAX_FAILED_ATTEMPTS) {
        account.lockedUntilMs = now + LOCKOUT_DURATION_MS;
        account.failedAttempts = 0;
        return { ok: false, error: 'Account locked after 5 invalid PIN attempts' };
      }
      return { ok: false, error: `Invalid PIN (${MAX_FAILED_ATTEMPTS - account.failedAttempts} attempts left)` };
    }

    account.failedAttempts = 0;
    account.lockedUntilMs = null;

    const session: DepotSession = {
      token: generateSecureToken(24),
      accountId: account.id,
      role: account.role,
      issuedAtMs: now,
      expiresAtMs: now + SESSION_TTL_MS,
    };
    this.activeSession = session;
    return { ok: true, session: { ...session } };
  }

  public getActiveSession(): DepotSession | null {
    if (!this.activeSession) return null;
    if (this.nowFn() >= this.activeSession.expiresAtMs) {
      this.activeSession = null;
      return null;
    }
    return { ...this.activeSession };
  }

  public logout(): void {
    this.activeSession = null;
  }

  public listAccounts(): Array<Omit<DepotVaultAccount, 'passcodeHash'>> {
    return Array.from(this.accounts.values()).map(({ passcodeHash: _hash, ...pub }) => pub);
  }
}
