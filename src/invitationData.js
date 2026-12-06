/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الزفاف (بيانات العروسين محمد وسالي)
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 قسم الصور
  // =========================================================================
  images: {
    // صورة العروسين
    couple: "/couple.jpg",

    // صورة معرض الصور
    gallery1: "/couple.jpg",

    // صورة الأطفال في أسفل الدعوة
    children: "/children.png",

    // صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "WE ARE GETTING MARRIED",

  // الاسمان بالخط الإنجليزي المائل
  scriptNames: "Mohamed & Sally",

  // ترويسة الدعوة
  headerTitleEn: "THE WEDDING OF OUR CHILDREN",
  headerTitleAr: "حفل زفاف مبارك",

  // بيانات العريس
  groom: {
    name: "Mohamed",
    nameAr: "محمد",
    subtitle: "GROOM"
  },

  // بيانات العروس
  bride: {
    name: "Sally",
    nameAr: "سالي",
    subtitle: "BRIDE"
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "We would love to have you with us as we celebrate the beginning of our forever.",

  // معرض الصور (صورة واحدة)
  gallery: {
    title: "PHOTO GALLERY",
    photos: [
      { id: 1, src: "/couple.jpg", fallback: "/images/couple.jpg", alt: "Mohamed & Sally" },
    ],
    photoMainPortrait: "/couple.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE WEDDING PARTY WILL TAKE PLACE AT:",
    timeDisplay: "3PM till 6PM",
    dateDayName: "SATURDAY",
    dateDayNameAr: "السبت",
    dateDayNumber: "12",
    dateMonthYear: "DECEMBER 2026",
    dateMonthYearAr: "ديسمبر ٢٠٢٦",
    // تاريخ ووقت الحفل: 12 ديسمبر 2026 الساعة 3:00 عصراً
    targetDateTime: "2026-12-12T15:00:00"
  },

  // تفاصيل المكان وخريطة الموقع
  location: {
    title: "LOCATION",
    venueName: "Ovia Hall",
    venueNameAr: "قاعة أوفيا",
    hotelName: "Tolip Hotel Olympic International City",
    address: "",
    addressAr: "فندق توليب المدينة الأولمبية الدولية",
    // رابط الخريطة المرسل من المستخدم
    mapUrl: "https://www.google.com/maps/search/Tolip%20Hotel%20Olympic%20International%20City/@29.900556564331055,31.682004928588867,17z?hl=en",
    googleMapsUrl: "https://www.google.com/maps/search/Tolip%20Hotel%20Olympic%20International%20City/@29.900556564331055,31.682004928588867,17z?hl=en",
    // تضمين خريطة Google Maps بالإحداثيات الدقيقة
    mapEmbedIframe: "https://maps.google.com/maps?q=29.900556564331055,31.682004928588867&hl=en&z=16&output=embed"
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "RSVP",
    subtitle: "PLEASE CONFIRM YOUR ATTENDANCE",
    namePlaceholder: "Your Full Name",
    messagePlaceholder: "Leave a warm message for Mohamed & Sally...",
    submitText: "CONFIRM RSVP",
    successHeading: "THANK YOU!",
    successMessage: "Your attendance response has been received with love for Mohamed & Sally ❤️"
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3"
};
