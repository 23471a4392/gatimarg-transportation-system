export type SupportedLocale = 'en' | 'te' | 'hi';

export interface GatiMargDictionary {
  brand: string;
  tagline: string;
  bookTicket: string;
  liveRadar: string;
  sosAlert: string;
  nextDeparture: string;
  offlineNotice: string;
}

export const GATIMARG_DICTIONARIES: Record<SupportedLocale, GatiMargDictionary> = {
  en: {
    brand: 'GatiMarg',
    tagline: 'Intercity Transit Operations & Mobility',
    bookTicket: 'Book Ticket',
    liveRadar: 'Live Highway Radar',
    sosAlert: 'Emergency SOS (112)',
    nextDeparture: 'Next departure in {mins} min',
    offlineNotice: 'Offline mode active — queued updates will sync automatically.',
  },
  te: {
    brand: 'గతిమార్గ్',
    tagline: 'ఇంటర్‌సిటీ బస్సు ఆపరేషన్స్ & ప్రయాణ వేదిక',
    bookTicket: 'టికెట్ బుక్ చేయండి',
    liveRadar: 'లైవ్ హైవే రాడార్',
    sosAlert: 'అత్యవసర SOS (112)',
    nextDeparture: 'తదుపరి బయలుదేరే సమయం {mins} నిమి',
    offlineNotice: 'ఆఫ్‌లైన్ మోడ్ — నెట్‌వర్క్ వచ్చినప్పుడు డేటా సింక్ అవుతుంది.',
  },
  hi: {
    brand: 'गतिमार्ग',
    tagline: 'इंटरसिटी बस संचालन एवं मोबिलिटी प्लेटफ़ॉर्म',
    bookTicket: 'टिकट बुक करें',
    liveRadar: 'लाइव हाईवे रडार',
    sosAlert: 'आपातकालीन SOS (112)',
    nextDeparture: 'अगली बस {mins} मिनट में',
    offlineNotice: 'ऑफ़लाइन मोड सक्रिय — कनेक्ट होने पर डेटा सिंक होगा।',
  },
};
