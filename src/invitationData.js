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

    // صور معرض الصور (صورتين فقط حسب الطلب)
    gallery1: "/couple.jpg",
    gallery2: "/gallery_rings.jpg",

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

  // معرض الصور (صورتين فقط)
  gallery: {
    title: "PHOTO GALLERY",
    photos: [
      { id: 1, src: "/couple.jpg", fallback: "/images/couple.jpg", alt: "Mohamed & Sally" },
      { id: 2, src: "/gallery_rings.jpg", fallback: "/images/gallery_rings.jpg", alt: "Wedding Rings" },
    ],
    photoMainPortrait: "/couple.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE WEDDING PARTY WILL TAKE PLACE AT:",
    timeDisplay: "04:00 PM",
    dateDayName: "SATURDAY",
    dateDayNameAr: "السبت",
    dateDayNumber: "12",
    dateMonthYear: "DECEMBER 2026",
    dateMonthYearAr: "ديسمبر ٢٠٢٦",
    // تاريخ ووقت الحفل: 12 ديسمبر 2026 الساعة 04:00 عصراً
    targetDateTime: "2026-12-12T16:00:00"
  },

  // تفاصيل المكان وخريطة الموقع
  location: {
    title: "LOCATION",
    venueName: "Tiki - Blue Nile Boat",
    venueNameAr: "تيكي - باخرة نايل بوت",
    address: "Blue Nile Boat - Maadi Cournich Cairo, Egypt",
    addressAr: "باخرة بلو نايل - كورنيش المعادي، القاهرة",
    // رابط الخريطة المرسل من المستخدم
    mapUrl: "https://maps.apple.com/place?coordinate=30.104230,31.278070&name=Blue%20Nile%20Boat%20-%20Maadi%20Cournich%20Cairo,%20Egypt&map=explore",
    googleMapsUrl: "https://maps.apple.com/place?coordinate=30.104230,31.278070&name=Blue%20Nile%20Boat%20-%20Maadi%20Cournich%20Cairo,%20Egypt&map=explore",
    // تضمين الخريطة عبر إحداثيات المكان (30.104230, 31.278070)
    mapEmbedIframe: "https://maps.google.com/maps?q=30.104230,31.278070&hl=en&z=15&output=embed"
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
