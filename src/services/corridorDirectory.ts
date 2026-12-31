export interface HighwayCorridorSpec {
  code: string;
  highwayNumber: string;
  originCity: string;
  destinationCity: string;
  originState: string;
  destinationState: string;
  distanceKm: number;
  typicalDurationMin: number;
  tollPlazasCount: number;
  estimatedTollInr: number;
  recommendedCoachClass: string;
  baseSleeperFareInr: number;
  baseSeaterFareInr: number;
  majorHalts: string[];
  evChargerMidpoints: string[];
  riskZones: string[];
}

export const NATIONAL_CORRIDOR_DIRECTORY: HighwayCorridorSpec[] = [
  {
    code: 'NH65-HYD-VJA',
    highwayNumber: 'NH-65',
    originCity: 'Hyderabad',
    destinationCity: 'Vijayawada',
    originState: 'Telangana',
    destinationState: 'Andhra Pradesh',
    distanceKm: 274,
    typicalDurationMin: 310,
    tollPlazasCount: 4,
    estimatedTollInr: 960,
    recommendedCoachClass: 'Volvo 9600 Multi-Axle Sleeper',
    baseSleeperFareInr: 999,
    baseSeaterFareInr: 680,
    majorHalts: ['LB Nagar', 'Choutuppal', 'Narketpally', 'Suryapet', 'Kodad', 'Nandigama'],
    evChargerMidpoints: ['Suryapet EV Hub 240kW', 'Kodad FastBay 180kW'],
    riskZones: ['Choutuppal Market Crossing', 'Kattangur S-Curve', 'Nandigama Canal Bridge'],
  },
  {
    code: 'NH44-HYD-BLR',
    highwayNumber: 'NH-44',
    originCity: 'Hyderabad',
    destinationCity: 'Bengaluru',
    originState: 'Telangana',
    destinationState: 'Karnataka',
    distanceKm: 569,
    typicalDurationMin: 540,
    tollPlazasCount: 8,
    estimatedTollInr: 1920,
    recommendedCoachClass: 'Volvo 9600 Multi-Axle Sleeper',
    baseSleeperFareInr: 1490,
    baseSeaterFareInr: 1050,
    majorHalts: ['Shamshabad', 'Jadcherla', 'Kurnool', 'Anantapur', 'Penukonda', 'Chikkaballapur'],
    evChargerMidpoints: ['Kurnool Plaza 240kW', 'Anantapur Bypass 240kW'],
    riskZones: ['Pebbair Diversion', 'Penukonda Ghat Section'],
  },
  {
    code: 'NH16-VJA-VIZ',
    highwayNumber: 'NH-16',
    originCity: 'Vijayawada',
    destinationCity: 'Visakhapatnam',
    originState: 'Andhra Pradesh',
    destinationState: 'Andhra Pradesh',
    distanceKm: 350,
    typicalDurationMin: 400,
    tollPlazasCount: 5,
    estimatedTollInr: 1210,
    recommendedCoachClass: 'Olectra CX2 Electric Luxury',
    baseSleeperFareInr: 1099,
    baseSeaterFareInr: 740,
    majorHalts: ['Eluru', 'Tanuku', 'Rajahmundry', 'Tuni', 'Anakapalle'],
    evChargerMidpoints: ['Rajahmundry Godavari Hub 240kW'],
    riskZones: ['Diwancheruvu Junction', 'Anakapalle Flyover Merge'],
  },
  {
    code: 'NH44-HYD-NGP',
    highwayNumber: 'NH-44',
    originCity: 'Hyderabad',
    destinationCity: 'Nagpur',
    originState: 'Telangana',
    destinationState: 'Maharashtra',
    distanceKm: 502,
    typicalDurationMin: 495,
    tollPlazasCount: 7,
    estimatedTollInr: 1680,
    recommendedCoachClass: 'BharatBenz AC Seater 53',
    baseSleeperFareInr: 1290,
    baseSeaterFareInr: 890,
    majorHalts: ['Kompally', 'Kamareddy', 'Nizamabad', 'Armoor', 'Adilabad', 'Hinganghat'],
    evChargerMidpoints: ['Nizamabad EV Station 180kW', 'Adilabad Border Charger 240kW'],
    riskZones: ['Adilabad Ghat Hairpins', 'Wardha River Approach'],
  },
  {
    code: 'NH65-HYD-PUN',
    highwayNumber: 'NH-65',
    originCity: 'Hyderabad',
    destinationCity: 'Pune',
    originState: 'Telangana',
    destinationState: 'Maharashtra',
    distanceKm: 558,
    typicalDurationMin: 560,
    tollPlazasCount: 7,
    estimatedTollInr: 1740,
    recommendedCoachClass: 'Volvo 9600 Multi-Axle Sleeper',
    baseSleeperFareInr: 1450,
    baseSeaterFareInr: 990,
    majorHalts: ['Sangareddy', 'Zaheerabad', 'Humnabad', 'Solapur', 'Indapur', 'Hadapsar'],
    evChargerMidpoints: ['Humnabad Hub 180kW', 'Solapur Express Hub 240kW'],
    riskZones: ['Zaheerabad Fog Belt', 'Bhigwan Lake Causeway'],
  },
  {
    code: 'NH48-BLR-CHE',
    highwayNumber: 'NH-48',
    originCity: 'Bengaluru',
    destinationCity: 'Chennai',
    originState: 'Karnataka',
    destinationState: 'Tamil Nadu',
    distanceKm: 346,
    typicalDurationMin: 390,
    tollPlazasCount: 6,
    estimatedTollInr: 1320,
    recommendedCoachClass: 'Olectra CX2 Electric Luxury',
    baseSleeperFareInr: 1050,
    baseSeaterFareInr: 720,
    majorHalts: ['Electronic City', 'Hosur', 'Krishnagiri', 'Ambur', 'Vellore', 'Sriperumbudur'],
    evChargerMidpoints: ['Krishnagiri EV Park 240kW', 'Vellore Highway Hub 240kW'],
    riskZones: ['Hosur Industrial Bottleneck', 'Sriperumbudur Truck Merge'],
  },
  {
    code: 'NH16-VJA-CHE',
    highwayNumber: 'NH-16',
    originCity: 'Vijayawada',
    destinationCity: 'Chennai',
    originState: 'Andhra Pradesh',
    destinationState: 'Tamil Nadu',
    distanceKm: 452,
    typicalDurationMin: 465,
    tollPlazasCount: 6,
    estimatedTollInr: 1490,
    recommendedCoachClass: 'Volvo 9600 Multi-Axle Sleeper',
    baseSleeperFareInr: 1220,
    baseSeaterFareInr: 840,
    majorHalts: ['Guntur', 'Ongole', 'Kavali', 'Nellore', 'Gudur', 'Sullurpeta'],
    evChargerMidpoints: ['Ongole EV Plaza 240kW', 'Nellore Hub 240kW'],
    riskZones: ['Tada Checkpost Merge', 'Chilakaluripet Bypass'],
  },
  {
    code: 'NH40-HYD-TPT',
    highwayNumber: 'NH-40',
    originCity: 'Hyderabad',
    destinationCity: 'Tirupati',
    originState: 'Telangana',
    destinationState: 'Andhra Pradesh',
    distanceKm: 562,
    typicalDurationMin: 575,
    tollPlazasCount: 7,
    estimatedTollInr: 1620,
    recommendedCoachClass: 'Volvo 9600 Multi-Axle Sleeper',
    baseSleeperFareInr: 1380,
    baseSeaterFareInr: 960,
    majorHalts: ['Kurnool', 'Nandyal', 'Allagadda', 'Kadapa', 'Rajampet', 'Renigunta'],
    evChargerMidpoints: ['Nandyal EV Hub 180kW', 'Kadapa Hub 240kW'],
    riskZones: ['Guvalacheruvu Ghat Curve', 'Renigunta Rail Crossing'],
  },
  {
    code: 'NH48-PUN-MUM',
    highwayNumber: 'NH-48',
    originCity: 'Pune',
    destinationCity: 'Mumbai',
    originState: 'Maharashtra',
    destinationState: 'Maharashtra',
    distanceKm: 151,
    typicalDurationMin: 185,
    tollPlazasCount: 2,
    estimatedTollInr: 820,
    recommendedCoachClass: 'Olectra CX2 Electric Luxury',
    baseSleeperFareInr: 720,
    baseSeaterFareInr: 490,
    majorHalts: ['Wakad', 'Talegaon', 'Lonavala', 'Khalapur', 'Panvel', 'Vashi'],
    evChargerMidpoints: ['Khalapur Food Mall 240kW'],
    riskZones: ['Khandala Ghat Monsoon Fog', 'Bhor Ghat Descent'],
  },
  {
    code: 'NH275-BLR-MYS',
    highwayNumber: 'NH-275',
    originCity: 'Bengaluru',
    destinationCity: 'Mysuru',
    originState: 'Karnataka',
    destinationState: 'Karnataka',
    distanceKm: 145,
    typicalDurationMin: 150,
    tollPlazasCount: 2,
    estimatedTollInr: 540,
    recommendedCoachClass: 'Olectra CX2 Electric Luxury',
    baseSleeperFareInr: 580,
    baseSeaterFareInr: 390,
    majorHalts: ['Kengeri', 'Ramanagara', 'Channapatna', 'Maddur', 'Mandya', 'Srirangapatna'],
    evChargerMidpoints: ['Maddur Coffee Hub 180kW'],
    riskZones: ['Ramanagara Expressway Exit', 'Srirangapatna Bridge'],
  },
];

export function findCorridorsByState(stateName: string): HighwayCorridorSpec[] {
  const q = stateName.trim().toLowerCase();
  return NATIONAL_CORRIDOR_DIRECTORY.filter(
    (c) => c.originState.toLowerCase() === q || c.destinationState.toLowerCase() === q
  );
}

export function findCorridorByCities(origin: string, destination: string): HighwayCorridorSpec | undefined {
  const o = origin.trim().toLowerCase();
  const d = destination.trim().toLowerCase();
  return NATIONAL_CORRIDOR_DIRECTORY.find(
    (c) => c.originCity.toLowerCase() === o && c.destinationCity.toLowerCase() === d
  );
}

export function computeTotalNetworkDistanceKm(): number {
  return NATIONAL_CORRIDOR_DIRECTORY.reduce((sum, c) => sum + c.distanceKm, 0);
}
