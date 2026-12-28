// Centralized wedding configuration for Nalaka & Dasuni
// Replace all [PLACEHOLDER] values with confirmed wedding details.

export const weddingData = {
  couple: {
    groomSinhala: "නාලක",
    brideSinhala: "දසුනි",
    groomEnglish: "Nalaka",
    brideEnglish: "Dasuni",
    title: "Nalaka & Dasuni – Wedding Invitation",
    subtitle: "Together with their families",
    heroTagline: "We're Getting Married",
    hashtag: "#NalakaAndDasuni",
  },

  weddingDateISO: "2027-01-24T00:00:00+05:30",

  dateDisplay: {
    fullDate: "24 January 2027",
    dayOfWeek: "Sunday",
    year: "2027",
    nakathTime: "[Poruwa Nakath Time – 8.28 A.M]",
  },

  invitation: {
    sinhalaBlessing: "සියලු දෙවි දේවතාවුන්ගේ ආශිර්වාදයෙන් හා දෙමාපියන්ගේ ආදරණීය ආශිර්වාදයෙන්",
    englishMessage:
      "With the blessings of our parents and the love of our families, we joyfully invite you to celebrate the beginning of our beautiful journey together.",
    parentsNote:
      "Your presence and blessings on this auspicious day will be our greatest gift.",
  },

  events: [
    {
      id: "poruwa",
      name: "Poruwa Ceremony",
      sinhalaName: "පෝරුවේ චාරිත්‍රය",
      date: "24 January 2027",
      time: "[Poruwa Nakath Time – 8.28 A.M ]",
      venue: "[  Dutch Gate ,Aluthgama]",
      address: "[Full Venue Address – Dutch Gate, No 124, Wellipenna, Road, Aluthgama]",
      description:
        "Traditional Sri Lankan Poruwa rituals, Jayamangala Gatha, and blessings for the couple's new life together.",
      mapUrl: "",
      icon: "flame",
    },/*
    {
      id: "ceremony",
      name: "Wedding Ceremony",
      sinhalaName: "විවාහ මංගල්‍යය",
      date: "24 January 2027",
      time: "[Ceremony Time – To Be Announced]",
      venue: "[Venue Name – To Be Announced]",
      address: "[Full Venue Address – To Be Announced]",
      description:
        "Official registration and exchange of vows surrounded by family and cherished friends.",
      mapUrl: "",
      icon: "heart",
    },
    {
      id: "reception",
      name: "Reception",
      sinhalaName: "මංගල භෝජන සංග්‍රහය",
      date: "24 January 2027",
      time: "[Reception Time – To Be Announced]",
      venue: "[Venue Name – Dutch Gate,Aluthgama ]",
      address: "[Full Venue Address – To Be Announced]",
      description:
        "An evening of celebration, traditional hospitality, music, and dining together.",
      mapUrl: "",
      icon: "sparkles",
    },*/
  ],

  story: {
    heading: "Our Story",
    subheading: "Two paths, one timeless journey",
    intro:
      "[Couple story placeholder — share how Nalaka & Dasuni met, their cherished memories, and the journey leading to this special day.]",
    milestones: [
      {
        id: "milestone-1",
        date: "[Date / Year]",
        title: "[First Meeting]",
        description: "[Add a short note about how you first met.]",
      },
      {
        id: "milestone-2",
        date: "[Date / Year]",
        title: "[The Proposal]",
        description: "[Add a short note about the engagement or proposal.]",
      },
      {
        id: "milestone-3",
        date: "24 January 2027",
        title: "Forever Begins",
        description: "Celebrating our union with family and friends.",
      },
    ],
  },

  // Replace with actual couple photographs in public/images/
  heroImage: {
    src: "images/IMG_1062.JPG.jpeg",
    alt: "Nalaka and Dasuni – Wedding Portrait Placeholder",
  },


  storyImages: [
    { src: "images/IMG_1082.JPG.jpeg", alt: "Couple Story Portrait Placeholder" },
    { src: "images/IMG_1080.JPG.jpeg", alt: "Couple Story Portrait Placeholder" },
  ],

  gallery: [
    {
      id: 1,
      src: "images/ga/IMG_1077.JPG.jpeg",
      alt: "Pre-shoot Portrait 1 (Placeholder)",
      aspect: "portrait",
    },
    {
      id: 2,
      src: "images/ga/IMG_1064.JPG.jpeg",
      alt: "Floral & Ceremony Detail (Placeholder)",
      aspect: "landscape",
    },
    {
      id: 3,
      src: "images/IMG_1058.JPG.jpeg",
      alt: "Pre-shoot Portrait 2 (Placeholder)",
      aspect: "portrait",
    },
    {
      id: 4,
      src: "images/ga/IMG_1061.JPG.jpeg",
      alt: "Pre-shoot Portrait 3 (Placeholder)",
      aspect: "landscape",
    },
    {
      id: 5,
      src: "images/ga/IMG_4338.JPG.jpeg",
      alt: "Pre-shoot Portrait 3 (Placeholder)",
      aspect: "landscape",
    },
    {
      id: 6,
      src: "images/ga/IMG_1088.JPG.jpeg",
      alt: "Pre-shoot Portrait 4 (Placeholder)",
      aspect: "portrait",
    },
    {
      id: 7,
      src: "images/ga/IMG_1089.JPG.jpeg",
      alt: "Pre-shoot Portrait 5 (Placeholder)",
      aspect: "landscape",
    },
  ],

  location: {
    venueName: "Dutch Gate",
    address: "Dutch Gate, No 124, Wellipenna, Road, Aluthgama",
    // Replace with Google Maps Embed URL & Direct Directions URL when venue is confirmed
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.721740646273!2d79.99973437404543!3d6.429782024247338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae22f64e8883f7b%3A0x6fac6aa80342e43e!2sDutch%20Gate!5e0!3m2!1sen!2slk!4v1798394542646!5m2!1sen!2slk",

    googleMapsDirectionsUrl:
      "https://maps.app.goo.gl/NdeiMvjsnryQaWbA9",
  },

  contact: {
    groomFamilyPhone: "[Groom Family Contact – 0786601395 To Be Added]",
    brideFamilyPhone: "[Bride Family Contact – To Be Added]",
  },

  // Place your background music MP3 file at public/audio/wedding-music.mp3
  musicUrl: "/audio/wedding-music.mp3",

  footer: {
    thankYouMessage:
      "Thank you for being part of our lives and sharing in our joy as we begin our forever.",
    copyright: "© Nalaka & Dasuni. All rights reserved.",
  },
};
