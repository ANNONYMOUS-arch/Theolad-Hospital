export interface HospitalConfig {
  name: string;
  shortName: string;
  tagline: string;
  address: {
    street: string;
    locality: string;
    postalCode: string;
    country: string;
    full: string;
    directoryVerificationNote: string;
  };
  phoneDisplay: string;
  phoneE164: string;
  telHref: string;
  whatsappNumber: string;
  whatsappUrl: string;
  /**
   * Set to true ONLY after hospital management confirms that +2348033019689
   * is actively registered and monitored on WhatsApp.
   */
  whatsappConfirmed: boolean;
  /**
   * Populate only when an official hospital email address is supplied by management.
   */
  officialEmail: string | null;
  openingHours: {
    listedLabel: string;
    isProvisional: boolean;
    note: string;
  };
  rating: {
    score: string;
    reviewCount: number;
    source: string;
  };
  media: {
    exteriorPhotoUrl: string;
    exteriorPhotoAlt: string;
    exteriorPhotoCaption: string;
  };
}

export const defaultHospitalConfig: HospitalConfig = {
  name: 'Theolad Hospital',
  shortName: 'Theolad Hospital',
  tagline: 'Quality Healthcare. Compassionate Care.',
  address: {
    street: '4 Ayoka Street, Odunmosun Street, Bariga',
    locality: 'Lagos',
    postalCode: '102216',
    country: 'Nigeria',
    full: '4 Ayoka Street, Odunmosun Street, Bariga, Lagos 102216, Nigeria',
    directoryVerificationNote:
      'Listed address from public directory records. Because third-party listings show conflicting street details, hospital management can update or confirm the primary street address before final publication.',
  },
  phoneDisplay: '0803 301 9689',
  phoneE164: '+2348033019689',
  telHref: 'tel:+2348033019689',
  whatsappNumber: '2348033019689',
  whatsappUrl: 'https://wa.me/2348033019689',
  whatsappConfirmed: false,
  officialEmail: null,
  openingHours: {
    listedLabel: 'Listed as open 24 hours',
    isProvisional: true,
    note: 'Opening hours are listed as 24 hours in public directory records and are treated as provisional until confirmed by hospital management. Visitors are encouraged to call ahead before travelling.',
  },
  rating: {
    score: '4.4',
    reviewCount: 5,
    source: 'Google Business Profile',
  },
  media: {
    exteriorPhotoUrl: '/assets/aistudio/Screenshot_2026-12-12_182719_33c3679e.png',
    exteriorPhotoAlt:
      'Exterior view of the Theolad Hospital building in Bariga, Lagos showing the two-storey facility and compound entrance',
    exteriorPhotoCaption:
      'Exterior view of Theolad Hospital in Bariga, Lagos (supplied hospital photograph).',
  },
};

export interface WhatsAppEnquiryTemplates {
  general: string;
  appointment: string;
  services: string;
  directions: string;
}

export const whatsappTemplates: WhatsAppEnquiryTemplates = {
  general:
    'Hello Theolad Hospital, I would like to make a general enquiry regarding hospital information and visiting arrangements.',
  appointment:
    'Hello Theolad Hospital, I would like to submit an appointment enquiry. Could you please advise on availability and next steps?',
  services:
    'Hello Theolad Hospital, I would like to enquire about the medical services currently available at your Bariga hospital.',
  directions:
    'Hello Theolad Hospital, I am planning a visit and would appreciate directions to your location in Bariga, Lagos.',
};

export function buildWhatsAppLink(message: string, phone = defaultHospitalConfig.whatsappNumber): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
