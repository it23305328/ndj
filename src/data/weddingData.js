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
    nakathTime: "[Poruwa Nakath Time – To Be Announced]",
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
      time: "[Poruwa Nakath Time – To Be Announced]",
      venue: "[Venue Name – To Be Announced]",
      address: "[Full Venue Address – To Be Announced]",
      description:
        "Traditional Sri Lankan Poruwa rituals, Jayamangala Gatha, and blessings for the couple's new life together.",
      mapUrl: "",
      icon: "flame",
    },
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
      venue: "[Venue Name – To Be Announced]",
      address: "[Full Venue Address – To Be Announced]",
      description:
        "An evening of celebration, traditional hospitality, music, and dining together.",
      mapUrl: "",
      icon: "sparkles",
    },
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
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=80",
    alt: "Nalaka and Dasuni – Wedding Portrait Placeholder",
  },

  storyImage: {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    alt: "Couple Story Portrait Placeholder",
  },

  gallery: [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      alt: "Pre-shoot Portrait 1 (Placeholder)",
      aspect: "portrait",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
      alt: "Floral & Ceremony Detail (Placeholder)",
      aspect: "landscape",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      alt: "Pre-shoot Portrait 2 (Placeholder)",
      aspect: "portrait",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
      alt: "Pre-shoot Portrait 3 (Placeholder)",
      aspect: "landscape",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
      alt: "Pre-shoot Portrait 4 (Placeholder)",
      aspect: "portrait",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
      alt: "Pre-shoot Portrait 5 (Placeholder)",
      aspect: "landscape",
    },
  ],

  location: {
    venueName: "[Venue Name – To Be Announced]",
    address: "[Full Venue Address, City, Sri Lanka – To Be Announced]",
    // Replace with Google Maps Embed URL & Direct Directions URL when venue is confirmed
    googleMapsEmbedUrl: "",
    googleMapsDirectionsUrl: "",
    parkingNote: "[Optional parking or dress code note]",
  },

  contact: {
    groomFamilyPhone: "[Groom Family Contact – To Be Added]",
    brideFamilyPhone: "[Bride Family Contact – To Be Added]",
  },

  // Optional background music URL (e.g. "/audio/traditional-flute.mp3").
  // Leave empty if no audio file is provided.
  musicUrl: "",

  footer: {
    thankYouMessage:
      "Thank you for being part of our lives and sharing in our joy as we begin our forever.",
    copyright: "© Nalaka & Dasuni. All rights reserved.",
  },
};
