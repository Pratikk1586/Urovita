const BOOKING_KEYWORDS = [
  'book',
  'appointment',
  'schedule',
  'consult',
  'doctor visit',
  'meet doctor',
  'अपॉइंटमेंट',
  'बुक',
  'डॉक्टर से मिलना',
  'मिलना है',
  'डॉक्टर से संपर्क',
  'इलाज के लिए मिलना'
];

export function isBookingIntent(message: string): boolean {
  const normalized = message.toLowerCase().trim();
  
  // Direct check for keyword matches
  return BOOKING_KEYWORDS.some(keyword => normalized.includes(keyword));
}
