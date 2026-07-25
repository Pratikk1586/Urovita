export interface TranslationDict {
  title: string;
  subtitle: string;
  greeting: string;
  suggestions: string[];
  placeholder: string;
  send: string;
  callNow: string;
  whatsApp: string;
  fallbackText: string;
  
  // New Revisions UX Strings
  langSelectPrompt: string;
  englishOption: string;
  hindiOption: string;
  startOver: string;
  changeLanguage: string;
  backToMenu: string;
  askAnother: string;
  bookAppointment: string;
  bookAnother: string;
  
  // Booking Flow
  bookingStart: string;
  askName: string;
  askPhone: string;
  askTreatment: string;
  askDate: string;
  confirmSummary: string;
  bookingSuccess: string;
  bookingError: string;
  
  // Booking Validation Re-asks
  invalidName: string;
  invalidPhone: string;
  invalidDate: string;
  
  // Booking Actions
  confirm: string;
  edit: string;
  cancel: string;

  // Treatment Hindi translations
  treatments: Record<string, string>;
}

export const i18n: Record<'en' | 'hi', TranslationDict> = {
  en: {
    title: "Urovita Assistant",
    subtitle: "Online support",
    greeting: "Hi! I'm Urovita's assistant. Ask me about our treatments, doctor, facilities, or how to book an appointment.",
    suggestions: [
      "What treatments do you offer?",
      "How do I book an appointment?",
      "Where are you located?"
    ],
    placeholder: "Type your message...",
    send: "Send",
    callNow: "Call Now",
    whatsApp: "WhatsApp",
    fallbackText: "I'm not able to answer that from Urovita's website information. For anything beyond this, please call us at {{phone}} or message us on WhatsApp, and our team will help you directly.",
    
    langSelectPrompt: "Please choose your language / कृपया अपनी भाषा चुनें",
    englishOption: "English",
    hindiOption: "हिन्दी",
    startOver: "Start over",
    changeLanguage: "Change language / भाषा बदलें",
    backToMenu: "Back to menu",
    askAnother: "Ask another question",
    bookAppointment: "Book an appointment",
    bookAnother: "Book another appointment",
    
    bookingStart: "Sure, let's collect details for your appointment. You can type 'cancel' at any time to abort.",
    askName: "Please enter your full name:",
    askPhone: "Please enter your 10-digit mobile number:",
    askTreatment: "Please select a treatment from the options below:",
    askDate: "Please pick a preferred date:",
    confirmSummary: "Please confirm your details:\n• Name: {name}\n• Phone: {phone}\n• Treatment: {treatment}\n• Date: {date}\n\nIs this correct?",
    bookingSuccess: "Appointment request received. Our team will call you shortly to confirm.",
    bookingError: "Sorry, we encountered an error while processing your request. Please try again.",
    
    invalidName: "Full name is required. Please enter your name:",
    invalidPhone: "Please enter a valid 10-digit mobile number starting with 6-9:",
    invalidDate: "Date cannot be in the past. Please select tomorrow or a future date:",
    
    confirm: "Confirm",
    edit: "Edit",
    cancel: "Cancel",
    
    treatments: {
      'kidney-stones': "Kidney Stones Treatment",
      'prostate-care': "Prostate Care",
      'laser-endourology': "Laser & Endourology",
      'uro-oncology': "Uro Oncology",
      'male-infertility': "Male Infertility Treatment",
      'general-urology': "General Urology"
    }
  },
  hi: {
    title: "Urovita सहायक",
    subtitle: "ऑनलाइन सहायता",
    greeting: "नमस्ते! मैं Urovita का सहायक हूं। हमारे इलाज, डॉक्टर, सुविधाओं या अपॉइंटमेंट बुक करने के बारे में मुझसे पूछें।",
    suggestions: [
      "आप क्या इलाज प्रदान करते हैं?",
      "मैं अपॉइंटमेंट कैसे बुक करूं?",
      "आपका अस्पताल कहाँ स्थित है?"
    ],
    placeholder: "अपना संदेश लिखें...",
    send: "भेजें",
    callNow: "अभी कॉल करें",
    whatsApp: "व्हाट्सएप",
    fallbackText: "मैं यह जानकारी Urovita की वेबसाइट के डेटा से नहीं दे पा रहा हूं। इसके लिए कृपया {{phone}} पर कॉल करें या हमें WhatsApp पर मैसेज करें, हमारी टीम आपकी सीधे मदद करेगी।",
    
    langSelectPrompt: "Please choose your language / कृपया अपनी भाषा चुनें",
    englishOption: "English",
    hindiOption: "हिन्दी",
    startOver: "नई बातचीत शुरू करें",
    changeLanguage: "Change language / भाषा बदलें",
    backToMenu: "मुख्य मेनू",
    askAnother: "दूसरा प्रश्न पूछें",
    bookAppointment: "अपॉइंटमेंट बुक करें",
    bookAnother: "दूसरा अपॉइंटमेंट लें",
    
    bookingStart: "ज़रूर, आइए आपके अपॉइंटमेंट के लिए विवरण एकत्र करें। कभी भी रद्द करने के लिए आप 'cancel' या 'रद्द' लिख सकते हैं।",
    askName: "कृपया अपना पूरा नाम दर्ज करें:",
    askPhone: "कृपया अपना 10 अंकों का मोबाइल नंबर दर्ज करें:",
    askTreatment: "कृपया नीचे दिए गए विकल्पों में से इलाज चुनें:",
    askDate: "कृपया अपनी पसंद की तारीख चुनें:",
    confirmSummary: "कृपया अपने विवरण की पुष्टि करें:\n• नाम: {name}\n• फोन: {phone}\n• इलाज: {treatment}\n• तारीख: {date}\n\nक्या यह सही है?",
    bookingSuccess: "अपॉइंटमेंट का अनुरोध प्राप्त हो गया है। हमारी टीम पुष्टि के लिए जल्द ही आपसे संपर्क करेगी।",
    bookingError: "क्षमा करें, अनुरोध संसाधित करते समय एक त्रुटि हुई। कृपया पुन: प्रयास करें।",
    
    invalidName: "पूरा नाम आवश्यक है। कृपया अपना नाम दर्ज करें:",
    invalidPhone: "कृपया 6-9 से शुरू होने वाला एक वैध 10 अंकों का मोबाइल नंबर दर्ज करें:",
    invalidDate: "तारीख भूतकाल में नहीं हो सकती। कृपया कल या भविष्य की तारीख चुनें:",
    
    confirm: "पुष्टि करें",
    edit: "संशोधित करें",
    cancel: "रद्द करें",
    
    treatments: {
      'kidney-stones': "किडनी की पथरी का इलाज",
      'prostate-care': "प्रोस्टेट का इलाज",
      'laser-endourology': "लेजर और एंडोयूरोलॉजी",
      'uro-oncology': "यूरोलॉजिकल कैंसर का इलाज",
      'male-infertility': "पुरुष बांझपन का इलाज",
      'general-urology': "सामान्य यूरोलॉजी"
    }
  }
};
