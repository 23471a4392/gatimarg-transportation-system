import { PidsAnnouncement, AnnouncementType } from '../types/terminal';

export class TerminalAnnouncementService {
  /**
   * Generates formal statutory announcements in English, Telugu, and Hindi
   */
  public static generateAnnouncementScripts(params: {
    serviceNumber: string;
    destinationCity: string;
    scheduledTime: string;
    bayNumber: string;
    busNumber: string;
    announcementType: AnnouncementType;
    delayMinutes?: number;
  }): { scriptEnglish: string; scriptTelugu: string; scriptHindi: string } {
    const { serviceNumber, destinationCity, scheduledTime, bayNumber, busNumber, announcementType, delayMinutes } = params;

    if (announcementType === 'FIRST_BOARDING_CALL') {
      return {
        scriptEnglish: `May I have your attention please. GatiMarg Express Service number ${serviceNumber} departing for ${destinationCity} at ${scheduledTime} is now berthed at ${bayNumber}. Coach registration number ${busNumber}. Passengers holding confirmed e-tickets are requested to proceed to ${bayNumber} for luggage loading and boarding.`,
        scriptTelugu: `ప్రయాణికుల దృష్టికి ఒక ముఖ్యమైన సమాచారం. ${scheduledTime} గంటలకు ${destinationCity} వెళ్ళు గతిమార్గ సర్వీస్ నెంబర్ ${serviceNumber}, బస్సు నెంబర్ ${busNumber}, ప్రస్తుతం ${bayNumber} వద్ద ఆగింది. టికెట్ కలిగిన ప్రయాణికులు వెంటనే ${bayNumber} కు చేరుకోవాల్సిందిగా కోరుతున్నాము.`,
        scriptHindi: `यात्रियों कृपया ध्यान दें। ${scheduledTime} बजे ${destinationCity} जाने वाली गतिमार्ग एक्सप्रेस सेवा संख्या ${serviceNumber}, बस क्रमांक ${busNumber}, ${bayNumber} पर लग चुकी है। यात्रीगण कृपया अपने सामान के साथ ${bayNumber} पर प्रस्थान करें।`,
      };
    }

    if (announcementType === 'FINAL_CALL_IMMINENT_DEPARTURE') {
      return {
        scriptEnglish: `This is the final boarding call for GatiMarg Express Service number ${serviceNumber} to ${destinationCity}. The coach at ${bayNumber} is preparing for immediate highway dispatch. Boarding doors will close in two minutes.`,
        scriptTelugu: `గతిమార్గ సర్వీస్ ${serviceNumber} ${destinationCity} బస్సు ప్రయాణికులకు ఇది ఆఖరి పిలుపు. ${bayNumber} వద్ద ఉన్న బస్సు వెంటనే బయలుదేరుతున్నది. మిగిలిన ప్రయాణికులు త్వరపడండి.`,
        scriptHindi: `यह सेवा संख्या ${serviceNumber} ${destinationCity} के लिए अंतिम बोर्डिंग कॉल है। ${bayNumber} से बस प्रस्थान के लिए तैयार है। कृपया तुरंत सवार हों।`,
      };
    }

    if (announcementType === 'BAY_CHANGE_URGENT_NOTICE') {
      return {
        scriptEnglish: `Urgent passenger advisory. Due to platform operational management, GatiMarg Service number ${serviceNumber} to ${destinationCity} has been shifted to ${bayNumber}. Please proceed immediately to ${bayNumber}.`,
        scriptTelugu: `అత్యవసర సమాచారం. పరిపాలనా కారణాల వలన ${destinationCity} వెళ్ళు గతిమార్గ సర్వీస్ ${serviceNumber} ప్లాట్‌ఫారమ్ మార్చబడింది. బస్సు ఇప్పుడు ${bayNumber} వద్దకు మార్చబడింది.`,
        scriptHindi: `अति आवश्यक सूचना। परिचालन कारणों से ${destinationCity} जाने वाली सेवा संख्या ${serviceNumber} अब ${bayNumber} से रवाना होगी। कृपया ${bayNumber} पर पधारें।`,
      };
    }

    // Delay advisory
    const delay = delayMinutes || 20;
    return {
      scriptEnglish: `Regret the inconvenience. GatiMarg Service number ${serviceNumber} to ${destinationCity} scheduled at ${scheduledTime} is delayed by approximately ${delay} minutes due to highway congestion. Passengers may wait comfortably in the air-conditioned lounge.`,
      scriptTelugu: `ప్రయాణికులకు అసౌకర్యానికి చింతిస్తున్నాము. ${destinationCity} వెళ్ళు సర్వీస్ ${serviceNumber} జాతీయ రహదారి రద్దీ వలన సుమారు ${delay} నిమిషాలు ఆలస్యంగా నడుస్తుంది.`,
      scriptHindi: `यात्रियों को हुई असुविधा के लिए खेद है। ${destinationCity} जाने वाली सेवा संख्या ${serviceNumber} हाईवे ट्रैफिक के कारण लगभग ${delay} मिनट विलंबित है।`,
    };
  }

  /**
   * Triggers realistic audio playback using Web Speech Synthesis API
   */
  public static playAudioAnnouncement(text: string, lang = 'en-IN'): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = 0.95; // Steady PA announcer speed
        utterance.pitch = 1.0;
        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();
        window.speechSynthesis.speak(utterance);
      } else {
        resolve();
      }
    });
  }
}
