export type ServiceIconKey =
  | 'stethoscope'
  | 'calendar'
  | 'building'
  | 'phone'
  | 'users'
  | 'compass';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  icon: ServiceIconKey;
  enquiryTopic: string;
  whatsappPreset: string;
  /**
   * 'confirmed' indicates hospital management has verified this specific service.
   * 'enquiry-only' indicates a general hospital enquiry pathway pending confirmed service catalogue.
   */
  confirmationStatus: 'confirmed' | 'enquiry-only';
}

/**
 * Editable Medical Services Directory
 * ---------------------------------------------------------------------------
 * Hospital management can add, edit, or replace items below with confirmed
 * clinical departments, diagnostic capabilities, and consultation services.
 * Until management supplies confirmed clinical offerings, only non-diagnostic
 * enquiry pathways are listed so no unverified medical services are claimed.
 */
export const hospitalServicesData: ServiceItem[] = [
  {
    id: 'general-hospital-enquiries',
    title: 'General Hospital Enquiries',
    shortDescription:
      'Speak directly with hospital reception to ask about available consultations, visiting guidelines, and patient admission enquiries.',
    icon: 'stethoscope',
    enquiryTopic: 'General Hospital & Care Enquiry',
    whatsappPreset:
      'Hello Theolad Hospital, I would like to enquire about general healthcare services and consultation availability.',
    confirmationStatus: 'enquiry-only',
  },
  {
    id: 'appointment-scheduling-enquiries',
    title: 'Appointment & Consultation Enquiries',
    shortDescription:
      'Request information on scheduling an in-person visit or confirming when a healthcare professional is available to see you.',
    icon: 'calendar',
    enquiryTopic: 'Appointment & Consultation Enquiry',
    whatsappPreset:
      'Hello Theolad Hospital, I would like to enquire about available times for a hospital consultation.',
    confirmationStatus: 'enquiry-only',
  },
  {
    id: 'confirmed-service-availability',
    title: 'Clinical Department Availability',
    shortDescription:
      'Contact the hospital directly to confirm specific clinical departments, outpatient support, or care facilities prior to visiting.',
    icon: 'building',
    enquiryTopic: 'Clinical Department & Service Confirmation',
    whatsappPreset:
      'Hello Theolad Hospital, could you please confirm which clinical services and departments are currently available?',
    confirmationStatus: 'enquiry-only',
  },
  {
    id: 'patient-reception-support',
    title: 'Patient & Family Reception Support',
    shortDescription:
      'Guidance for patients and family members regarding arrival, documentation to bring along, and visitor coordination.',
    icon: 'users',
    enquiryTopic: 'Patient & Visitor Support',
    whatsappPreset:
      'Hello Theolad Hospital, I would like guidance on visiting hours and what to bring for a patient visit.',
    confirmationStatus: 'enquiry-only',
  },
  {
    id: 'directions-access-enquiry',
    title: 'Location & Accessibility Assistance',
    shortDescription:
      'Get landmark guidance and road access details for reaching the hospital in Bariga, Lagos before setting out.',
    icon: 'compass',
    enquiryTopic: 'Location & Directions Enquiry',
    whatsappPreset:
      'Hello Theolad Hospital, could you please share directions and landmark guidance to your Bariga facility?',
    confirmationStatus: 'enquiry-only',
  },
  {
    id: 'direct-telephone-desk',
    title: '24-Hour Listed Telephone Desk',
    shortDescription:
      'Call 0803 301 9689 directly to verify current operating hours, urgent arrival guidance, and reception availability.',
    icon: 'phone',
    enquiryTopic: 'Telephone Verification & Urgent Guidance',
    whatsappPreset:
      'Hello Theolad Hospital, I am calling or messaging to confirm current hospital opening hours and reception availability.',
    confirmationStatus: 'enquiry-only',
  },
];
