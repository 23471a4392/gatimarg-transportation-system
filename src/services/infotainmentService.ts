import { MediaContentItem, BerthPowerSocket, AttendantCallRequest } from '../types/infotainment';

export const MEDIA_CATALOG: MediaContentItem[] = [
  {
    id: 'med-1',
    title: 'RRR (Rise Roar Revolt) - Uncut 4K',
    language: 'TELUGU',
    category: 'BLOCKBUSTER_MOVIES',
    durationMinutes: 182,
    streamingBitrateKbps: 4500,
    starCast: 'N. T. Rama Rao Jr., Ram Charan, Alia Bhatt',
    synopsis: 'A tale of two legendary revolutionaries and their journey away from home before they began fighting for their country in the 1920s.',
    viewCount: 1420,
  },
  {
    id: 'med-2',
    title: 'Kalki 2898 AD - Epic Sci-Fi',
    language: 'TELUGU',
    category: 'BLOCKBUSTER_MOVIES',
    durationMinutes: 181,
    streamingBitrateKbps: 4500,
    starCast: 'Prabhas, Amitabh Bachchan, Kamal Haasan, Deepika Padukone',
    synopsis: 'A modern avatar of Vishnu descends to protect the world from evil forces in a post-apocalyptic future setting.',
    viewCount: 2180,
  },
  {
    id: 'med-3',
    title: 'Pushpa 2: The Rule (Exclusive Preview)',
    language: 'TELUGU',
    category: 'BLOCKBUSTER_MOVIES',
    durationMinutes: 165,
    streamingBitrateKbps: 4500,
    starCast: 'Allu Arjun, Rashmika Mandanna, Fahadh Faasil',
    synopsis: 'Pushpa Raj consolidates his red sandalwood empire while clashing with SP Bhanwar Singh Shekhawat.',
    viewCount: 3410,
  },
  {
    id: 'med-4',
    title: 'Krishna Valley & Deccan Highway Odyssey',
    language: 'ENGLISH',
    category: 'TRAVEL_DOCUMENTARIES',
    durationMinutes: 45,
    streamingBitrateKbps: 3000,
    starCast: 'National Geographic India',
    synopsis: 'Explore the scenic highway route from Hyderabad Nizams city across Suryapet paddy fields to Vijayawada Kanaka Durga shrine.',
    viewCount: 620,
  },
  {
    id: 'med-5',
    title: 'Deep Sleep Binaural Rain & Coastal Breeze',
    language: 'ENGLISH',
    category: 'MEDITATION_SLEEP_AUDIO',
    durationMinutes: 360,
    streamingBitrateKbps: 320,
    starCast: 'GatiMarg Sleep Acoustics Lab',
    synopsis: 'Calming delta wave acoustic soundscape tuned to coach engine RPM for restful overnight sleeper slumber.',
    viewCount: 890,
  },
  {
    id: 'med-6',
    title: 'Interstate Highway Safety & Emergency SOP',
    language: 'TELUGU',
    category: 'HIGHWAY_SAFETY_GUIDE',
    durationMinutes: 12,
    streamingBitrateKbps: 2000,
    starCast: 'Transport Commissionerate & GatiMarg Safety Crew',
    synopsis: 'Essential passenger briefing on emergency door operation, fire hammers, and seatbelt usage on expressways.',
    viewCount: 4500,
  },
];

export class OnboardInfotainmentService {
  /**
   * Generates initial power telemetry for all 30 sleeper berths
   */
  public static generateInitialBerthSockets(): BerthPowerSocket[] {
    const sockets: BerthPowerSocket[] = [];

    // 15 Lower Berths
    for (let i = 1; i <= 15; i++) {
      const num = `L-${i < 10 ? '0' + i : i}`;
      sockets.push({
        berthNumber: num,
        deck: 'LOWER_DECK',
        voltageVolts: 232,
        currentAmperes: 0.18,
        powerWatts: Math.round(232 * 0.18),
        status: i === 7 ? 'OVERLOAD_TRIPPED' : 'ACTIVE_NORMAL',
        isUsbOccupied: i % 2 === 0,
      });
    }

    // 15 Upper Berths
    for (let i = 1; i <= 15; i++) {
      const num = `U-${i < 10 ? '0' + i : i}`;
      sockets.push({
        berthNumber: num,
        deck: 'UPPER_DECK',
        voltageVolts: 230,
        currentAmperes: 0.15,
        powerWatts: Math.round(230 * 0.15),
        status: 'ACTIVE_NORMAL',
        isUsbOccupied: i % 3 === 0,
      });
    }

    return sockets;
  }
}
