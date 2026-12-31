import { describe, expect, it, vi } from 'vitest';
import { computeContrastRatio, evaluateWcagContrast } from '../src/a11y/contrastChecker';
import { LiveRegionAnnouncer } from '../src/a11y/liveAnnouncer';
import { ModalFocusTrap } from '../src/a11y/focusTrap';
import { KeyboardShortcutRegistry } from '../src/a11y/keyboardShortcuts';
import { GATIMARG_DICTIONARIES } from '../src/i18n/dictionaries';
import { resolveLocale, translate } from '../src/i18n/translator';
import { formatDistanceKm, formatEtaMinutes, formatInr } from '../src/i18n/transportFormatters';

describe('Accessibility & EN/TE/HI Localization', () => {
  it('evaluates WCAG contrast, announces alerts, traps focus, and checks shortcuts', () => {
    expect(computeContrastRatio('#ffffff', '#000000')).toBe(21);
    expect(evaluateWcagContrast('#ffffff', '#000000').aaaNormal).toBe(true);

    const announcer = new LiveRegionAnnouncer(document);
    announcer.announce('Bus arriving', 'assertive');
    expect(announcer.getHistory()).toHaveLength(1);

    document.body.innerHTML = '<button id="o">O</button><div id="d"><button id="a">A</button><button id="b">B</button></div>';
    const onEsc = vi.fn();
    const trap = new ModalFocusTrap(document.getElementById('d')!, onEsc);
    trap.activate();
    document.getElementById('a')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(onEsc).toHaveBeenCalledTimes(1);
    trap.deactivate();

    const reg = new KeyboardShortcutRegistry();
    const act = vi.fn();
    reg.register({ id: 'go', key: 'k', ctrl: true, action: act });
    expect(reg.handle(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, cancelable: true }))).toBe(true);
    expect(act).toHaveBeenCalledTimes(1);
  });

  it('maintains EN/TE/HI key parity and formats INR, km, and ETA', () => {
    const keys = Object.keys(GATIMARG_DICTIONARIES.en).sort();
    expect(Object.keys(GATIMARG_DICTIONARIES.te).sort()).toEqual(keys);
    expect(Object.keys(GATIMARG_DICTIONARIES.hi).sort()).toEqual(keys);
    expect(resolveLocale('te-IN')).toBe('te');
    expect(translate('hi', 'nextDeparture', { mins: 12 })).toContain('12');
    expect(formatInr(1250)).toContain('1,250');
    expect(formatDistanceKm(274.24)).toBe('274.2 km');
    expect(formatEtaMinutes(125)).toBe('2 hr 5 min');
  });
});
