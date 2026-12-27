export type Language = 'en' | 'mr';

export interface InviteEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  startIso: string;
  venue: string;
  address: string;
  mapUrl: string;
  note?: string;
}

export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  caption: string;
  accent: string;
}

export interface GalleryPhoto {
  id: string;
  label: string;
  caption: string;
  placeholderNote: string;
}

export interface InviteUiLabels {
  languageToggle: string;
  musicOn: string;
  musicOff: string;
  tapToOpen: string;
  tapLotusAria: string;
  skipOpening: string;
  scrollHint: string;
  withDivider: string;
  familyHeading: string;
  coupleSubheading: string;
  coupleHeading: string;
  groomLabel: string;
  brideLabel: string;
  photoPlaceholderLabel: string;
  storySubheading: string;
  storyHeading: string;
  gallerySubheading: string;
  galleryHeading: string;
  gallerySwipeHint: string;
  lightboxClose: string;
  lightboxPrev: string;
  lightboxNext: string;
  saveTheDateTitle: string;
  dateRevealHint: string;
  revealAll: string;
  dateParts: [string, string, string];
  countdownHeading: string;
  countdownLead: string;
  countdownPassed: string;
  daysLabel: string;
  hoursLabel: string;
  minutesLabel: string;
  secondsLabel: string;
  timelineSubheading: string;
  timelineHeading: string;
  eventsSwipeHint: string;
  scrollUpAria: string;
  viewOnMap: string;
  addToCalendar: string;
  venueSubheading: string;
  venueHeading: string;
  getDirections: string;
  rsvpSubheading: string;
  rsvpHeading: string;
  rsvpNameLabel: string;
  rsvpNamePlaceholder: string;
  rsvpAttendingLabel: string;
  rsvpYes: string;
  rsvpNo: string;
  rsvpGuestsLabel: string;
  rsvpFunctionsLabel: string;
  rsvpSubmit: string;
  rsvpConfirmation: string;
  thankYouTitle: string;
  warmlyWelcomedBy: string;
  shareOnWhatsApp: string;
  madeWithLove: string;
}

export interface InviteLocaleContent {
  title: string;
  groom: string;
  bride: string;
  coupleDisplay: string;
  city: string;
  cityShort: string;
  weddingDateFull: string;
  heroShubhVivah: string;
  heroTogetherLine: string;
  heroWeds: string;
  heroDatePill: string;
  introLine: string;
  groomFamilyText: string;
  brideFamilyText: string;
  groomParentsLines: [string, string, string];
  brideParentsLines: [string, string, string];
  quote: string;
  story: StoryChapter[];
  gallery: GalleryPhoto[];
  events: InviteEvent[];
  closing: string;
  familyList: string;
  footer: string;
  ui: InviteUiLabels;
}

export const INVITE_META = {
  brand: 'Lotus Sarovar',
  monogram: 'RK',
  hashtag: '#RohanKiKritika',
  city: 'Akola',
  countdownTargetIso: '2027-02-20T11:30:00+05:30',
  rsvpPhone: '91XXXXXXXXXX',
} as const;

export const INVITE_CONTENT: Record<Language, InviteLocaleContent> = {
  en: {
    title: 'Wedding Invitation',
    groom: 'Rohan',
    bride: 'Kritika',
    coupleDisplay: 'Rohan & Kritika',
    city: 'Akola, Maharashtra',
    cityShort: 'Akola',
    weddingDateFull: '20 February 2027',
    heroShubhVivah: 'शुभ विवाह',
    heroTogetherLine: 'Together with our families',
    heroWeds: 'weds',
    heroDatePill: 'Saturday · 20 February 2027',
    introLine:
      'With the blessings of our families, we joyfully invite you to celebrate the wedding of',
    groomFamilyText: 'Rohan, son of Mr. Suresh Kadam & Mrs. Meena Kadam',
    brideFamilyText: 'Kritika, daughter of Mr. Anil Deshmukh & Mrs. Sunita Deshmukh',
    groomParentsLines: ['Son of', 'Mr. Suresh Kadam &', 'Mrs. Meena Kadam'],
    brideParentsLines: ['Daughter of', 'Mr. Anil Deshmukh &', 'Mrs. Sunita Deshmukh'],
    quote: 'Two souls, one heart, a lifetime of love.',
    story: [
      {
        id: 'chapter-1',
        year: 'Chapter I',
        title: 'First Glance',
        caption:
          'A warm conversation over evening chai that turned minutes into hours and strangers into kindred spirits.',
        accent: '01',
      },
      {
        id: 'chapter-2',
        year: 'Chapter II',
        title: 'Growing Together',
        caption:
          'Through seasons of laughter, quiet support, and shared dreams, every step brought us closer to home.',
        accent: '02',
      },
      {
        id: 'chapter-3',
        year: 'Chapter III',
        title: 'Forever Begins',
        caption:
          'Surrounded by the blessings of our elders and loved ones, we now step hand-in-hand into a lifetime together.',
        accent: '03',
      },
    ],
    gallery: [
      {
        id: 'moment-1',
        label: 'Photo 01',
        caption: 'Where It All Began',
        placeholderNote: '',
      },
      {
        id: 'moment-2',
        label: 'Photo 02',
        caption: 'Walking Together',
        placeholderNote: '',
      },
      {
        id: 'moment-3',
        label: 'Photo 03',
        caption: 'With Family Blessings',
        placeholderNote: '',
      },
      {
        id: 'moment-4',
        label: 'Photo 04',
        caption: 'Our Forever',
        placeholderNote: '',
      },
    ],
    events: [
      {
        id: 'haldi-sangeet',
        name: 'Haldi & Sangeet Ceremony',
        date: '18 Feb 2027',
        time: '5:00 PM',
        startIso: '2027-02-18T17:00:00+05:30',
        venue: 'Shree Garden Lawns',
        address: 'Shree Garden Lawns, Akola',
        mapUrl: 'https://maps.google.com/?q=Shree+Garden+Lawns+Akola',
        note: 'Dress code: Yellow, pastel & festive florals',
      },
      {
        id: 'wedding',
        name: 'Wedding',
        date: '20 Feb 2027',
        time: '11:30 AM',
        startIso: '2027-02-20T11:30:00+05:30',
        venue: 'Royal Palace Banquet Hall',
        address: 'Royal Palace Banquet Hall, Akola',
        mapUrl: 'https://maps.google.com/?q=Royal+Palace+Banquet+Hall+Akola',
        note: 'Valet parking available at the main gate',
      },
      {
        id: 'reception',
        name: 'Reception',
        date: '20 Feb 2027',
        time: '7:30 PM',
        startIso: '2027-02-20T19:30:00+05:30',
        venue: 'Royal Palace Banquet Hall',
        address: 'Royal Palace Banquet Hall, Akola',
        mapUrl: 'https://maps.google.com/?q=Royal+Palace+Banquet+Hall+Akola',
        note: 'Dress code: Traditional or formal evening attire',
      },
    ],
    closing: 'Your presence will be the most precious gift.',
    familyList: 'Brothers & Sisters, Uncles & Aunts, All Family Members & Friends',
    footer: 'With love, Rohan & Kritika',
    ui: {
      languageToggle: 'मराठी',
      musicOn: 'Music On',
      musicOff: 'Music Off',
      tapToOpen: 'Tap the lotus to open',
      tapLotusAria: 'Tap the lotus bud to open the wedding invitation',
      skipOpening: 'Skip intro',
      scrollHint: 'Scroll to explore',
      withDivider: 'with',
      familyHeading: 'Families & Blessings',
      coupleSubheading: 'The Couple',
      coupleHeading: 'Meet the Couple',
      groomLabel: 'The Groom',
      brideLabel: 'The Bride',
      photoPlaceholderLabel: 'Photo Placeholder',
      storySubheading: 'Our Journey',
      storyHeading: 'Three Chapters',
      gallerySubheading: 'Moments',
      galleryHeading: 'Captured Memories',
      gallerySwipeHint: 'Swipe & tap to view',
      lightboxClose: 'Close photo viewer',
      lightboxPrev: 'Previous photo',
      lightboxNext: 'Next photo',
      saveTheDateTitle: 'Save the Date',
      dateRevealHint: 'Tap each lotus bud to reveal the date',
      revealAll: 'Reveal all',
      dateParts: ['20', 'February', '2027'],
      countdownHeading: 'Counting Every Moment',
      countdownLead: 'Counting down the moments until the celebration begins!',
      countdownPassed: 'The celebration has begun!',
      daysLabel: 'Days',
      hoursLabel: 'Hours',
      minutesLabel: 'Min',
      secondsLabel: 'Sec',
      timelineSubheading: 'Celebrations',
      timelineHeading: 'Wedding Functions',
      eventsSwipeHint: 'Swipe',
      scrollUpAria: 'Scroll up to next page',
      viewOnMap: 'View on Map',
      addToCalendar: 'Add to Calendar',
      venueSubheading: 'Locations',
      venueHeading: 'The Venues',
      getDirections: 'Get Directions',
      rsvpSubheading: 'Kindly Respond',
      rsvpHeading: 'RSVP',
      rsvpNameLabel: 'Your Name',
      rsvpNamePlaceholder: 'Enter your full name',
      rsvpAttendingLabel: 'Will you be joining us?',
      rsvpYes: 'Joyfully Accepts',
      rsvpNo: 'Regretfully Declines',
      rsvpGuestsLabel: 'Number of Guests',
      rsvpFunctionsLabel: 'Functions Attending',
      rsvpSubmit: 'Send RSVP on WhatsApp',
      rsvpConfirmation: 'Your message is ready, press send in WhatsApp',
      thankYouTitle: 'Thank You',
      warmlyWelcomedBy: 'Warmly Welcomed By',
      shareOnWhatsApp: 'Share on WhatsApp',
      madeWithLove: 'Made with love',
    },
  },
  mr: {
    title: 'शुभविवाह निमंत्रण',
    groom: 'रोहन',
    bride: 'कृतिका',
    coupleDisplay: 'रोहन आणि कृतिका',
    city: 'अकोला, महाराष्ट्र',
    cityShort: 'अकोला',
    weddingDateFull: '२० फेब्रुवारी २०२७',
    heroShubhVivah: 'शुभ विवाह',
    heroTogetherLine: 'आमच्या दोन्ही परिवारांच्या स्नेहाने',
    heroWeds: 'शुभविवाह',
    heroDatePill: 'शनिवार · २० फेब्रुवारी २०२७',
    introLine:
      'आमच्या कुटुंबांच्या आशीर्वादाने, आम्ही आपल्याला सस्नेह निमंत्रित करतो की आमच्या विवाह सोहळ्यास उपस्थित राहावे',
    groomFamilyText: 'रोहन, श्री. सुरेश कदम व सौ. मीना कदम यांचे चिरंजीव',
    brideFamilyText: 'कृतिका, श्री. अनिल देशमुख व सौ. सुनीता देशमुख यांची सुकन्या',
    groomParentsLines: ['श्री. सुरेश कदम व', 'सौ. मीना कदम', 'यांचे चिरंजीव'],
    brideParentsLines: ['श्री. अनिल देशमुख व', 'सौ. सुनीता देशमुख', 'यांची सुकन्या'],
    quote: 'दोन जीव, एक हृदय, प्रेमाचा अनंत प्रवास.',
    story: [
      {
        id: 'chapter-1',
        year: 'अध्याय १',
        title: 'पहिली भेट',
        caption:
          'संध्याकाळच्या चहावर रंगलेल्या गप्पांनी मिनिटांचे तास केले आणि दोन अनोळखी मने एकमेकांशी जोडली गेली.',
        accent: '०१',
      },
      {
        id: 'chapter-2',
        year: 'अध्याय २',
        title: 'सोबतचा प्रवास',
        caption:
          'हास्य, निखळ साथ आणि सामायिक स्वप्नांच्या ऋतूंमधून प्रत्येक पाऊल आम्हाला अधिक जवळ आणत गेले.',
        accent: '०२',
      },
      {
        id: 'chapter-3',
        year: 'अध्याय ३',
        title: 'नवीन सुरुवात',
        caption:
          'वडिलधाऱ्यांच्या आशीर्वादाने आणि स्नेहीजनांच्या साक्षीने आम्ही आता आयुष्यभराच्या साथीसाठी सज्ज आहोत.',
        accent: '०३',
      },
    ],
    gallery: [
      {
        id: 'moment-1',
        label: 'छायाचित्र ०१',
        caption: 'जिथून सुरुवात झाली',
        placeholderNote: '',
      },
      {
        id: 'moment-2',
        label: 'छायाचित्र ०२',
        caption: 'सोबतचा प्रवास',
        placeholderNote: '',
      },
      {
        id: 'moment-3',
        label: 'छायाचित्र ०३',
        caption: 'परिवाराच्या आशीर्वादाने',
        placeholderNote: '',
      },
      {
        id: 'moment-4',
        label: 'छायाचित्र ०४',
        caption: 'आमची अनंत साथ',
        placeholderNote: '',
      },
    ],
    events: [
      {
        id: 'haldi-sangeet',
        name: 'हळद व संगीत सोहळा',
        date: '१८ फेब्रुवारी २०२७',
        time: 'सायं. ५:०० वाजता',
        startIso: '2027-02-18T17:00:00+05:30',
        venue: 'श्री गार्डन लॉन्स',
        address: 'Shree Garden Lawns, Akola',
        mapUrl: 'https://maps.google.com/?q=Shree+Garden+Lawns+Akola',
        note: 'पोशाख: पिवळा, पेस्टल आणि उत्सवी रंग',
      },
      {
        id: 'wedding',
        name: 'शुभविवाह',
        date: '२० फेब्रुवारी २०२७',
        time: 'सकाळी ११:३० वाजता',
        startIso: '2027-02-20T11:30:00+05:30',
        venue: 'रॉयल पॅलेस बँक्वेट हॉल',
        address: 'Royal Palace Banquet Hall, Akola',
        mapUrl: 'https://maps.google.com/?q=Royal+Palace+Banquet+Hall+Akola',
        note: 'मुख्य प्रवेशद्वारावर व्हॅले पार्किंग उपलब्ध',
      },
      {
        id: 'reception',
        name: 'स्वागत समारंभ (रिसेप्शन)',
        date: '२० फेब्रुवारी २०२७',
        time: 'सायं. ७:३० वाजता',
        startIso: '2027-02-20T19:30:00+05:30',
        venue: 'रॉयल पॅलेस बँक्वेट हॉल',
        address: 'Royal Palace Banquet Hall, Akola',
        mapUrl: 'https://maps.google.com/?q=Royal+Palace+Banquet+Hall+Akola',
        note: 'पोशाख: पारंपरिक किंवा औपचारिक सायंकाळचा पोशाख',
      },
    ],
    closing: 'आपली उपस्थिती हीच आमच्यासाठी सर्वात मोठी भेट आहे.',
    familyList: 'भाऊ व बहिणी, काका-काकी, मामा-मामी, सर्व परिवारजन आणि स्नेहीजन',
    footer: 'सस्नेह, रोहन व कृतिका',
    ui: {
      languageToggle: 'English',
      musicOn: 'संगीत सुरू',
      musicOff: 'संगीत बंद',
      tapToOpen: 'उघडण्यासाठी कमळावर टॅप करा',
      tapLotusAria: 'विवाह निमंत्रण उघडण्यासाठी कमळाच्या कळीवर टॅप करा',
      skipOpening: 'वगळा',
      scrollHint: 'पुढे पाहण्यासाठी स्क्रोल करा',
      withDivider: 'शुभ विवाह',
      familyHeading: 'परिवार आणि आशीर्वाद',
      coupleSubheading: 'वधू व वर',
      coupleHeading: 'वधू-वर परिचय',
      groomLabel: 'वर',
      brideLabel: 'वधू',
      photoPlaceholderLabel: 'छायाचित्र स्थान',
      storySubheading: 'आमचा प्रवास',
      storyHeading: 'तीन अध्याय',
      gallerySubheading: 'आठवणी',
      galleryHeading: 'सुंदर क्षण',
      gallerySwipeHint: 'पाहण्यासाठी स्वाइप व टॅप करा',
      lightboxClose: 'बंद करा',
      lightboxPrev: 'मागील छायाचित्र',
      lightboxNext: 'पुढील छायाचित्र',
      saveTheDateTitle: 'शुभ दिन',
      dateRevealHint: 'तारीख पाहण्यासाठी प्रत्येक कमळाच्या कळीवर टॅप करा',
      revealAll: 'सर्व उघडा',
      dateParts: ['२०', 'फेब्रुवारी', '२०२७'],
      countdownHeading: 'शुभमंगल प्रतीक्षा',
      countdownLead: 'शुभमंगल क्षणाची आतुरतेने प्रतीक्षा!',
      countdownPassed: 'विवाह सोहळा सुरू झाला आहे!',
      daysLabel: 'दिवस',
      hoursLabel: 'तास',
      minutesLabel: 'मिनिटे',
      secondsLabel: 'सेकंद',
      timelineSubheading: 'कार्यक्रम',
      timelineHeading: 'विवाह सोहळे',
      eventsSwipeHint: 'स्वाइप करा',
      scrollUpAria: 'पुढील पानावर जा',
      viewOnMap: 'नकाशा पहा',
      addToCalendar: 'कॅलेंडरमध्ये जोडा',
      venueSubheading: 'स्थळ',
      venueHeading: 'विवाह स्थळे',
      getDirections: 'दिशानिर्देश पहा',
      rsvpSubheading: 'प्रतिसाद',
      rsvpHeading: 'उपस्थिती कळवा',
      rsvpNameLabel: 'आपले नाव',
      rsvpNamePlaceholder: 'येथे पूर्ण नाव लिहा',
      rsvpAttendingLabel: 'आपण सोहळ्यास उपस्थित राहणार का?',
      rsvpYes: 'होय, आनंदाने येतोय',
      rsvpNo: 'दिलगिरी, येता येणार नाही',
      rsvpGuestsLabel: 'अतिथी संख्या',
      rsvpFunctionsLabel: 'कोणत्या कार्यक्रमांना उपस्थित राहाल?',
      rsvpSubmit: 'WhatsApp वर प्रतिसाद पाठवा',
      rsvpConfirmation: 'तुमचा संदेश तयार आहे, WhatsApp मध्ये Send दाबा',
      thankYouTitle: 'धन्यवाद',
      warmlyWelcomedBy: 'निमंत्रक',
      shareOnWhatsApp: 'WhatsApp वर शेअर करा',
      madeWithLove: 'प्रेमाने साकारलेले',
    },
  },
};

export function getWeddingDateParts(iso: string = INVITE_META.countdownTargetIso) {
  const d = new Date(iso);
  const parts = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).formatToParts(d);

  const day = parts.find((p) => p.type === 'day')?.value ?? '20';
  const month = parts.find((p) => p.type === 'month')?.value ?? '02';
  const year = parts.find((p) => p.type === 'year')?.value ?? '2027';
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Kolkata',
  }).format(d);

  const dotDate = `${day}.${month}.${year}`;
  return {
    dotDate,
    weekday,
    fullLabel: `${dotDate} (${weekday})`,
  };
}
