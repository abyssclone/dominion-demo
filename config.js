// config.js - all hall details live here.
// Everything marked SAMPLE is a placeholder until the client gives real details.

const CONFIG = {
  venue: {
    name: "Dominion Halls",
    tagline: "Where Every Celebration Begins",
    description: "A full-service event centre in the heart of Ring Road, Ibadan, for weddings, corporate events and social gatherings.",
    address: "76, Mko Abiola Way, Ring Road, Ibadan",
    phone: "0000 000 0000",                // SAMPLE
    whatsapp: "2340000000000",             // SAMPLE, international format, no + or spaces
    email: "hello@example.com",            // SAMPLE
    hours: "Mon - Sat, 9am - 6pm",         // SAMPLE
    instagram: "https://instagram.com/dominion_halls",
    facebook: "#"
  },

  colors: {
    gold: "#C9A24B",
    goldLight: "#E8CE8A",
    black: "#0B0B0D",
    charcoal: "#17171B",
    purple: "#3B1F6B",
    ivory: "#F6F1E7"
  },

  services: [
    { number: "01", title: "Weddings", text: "Receptions and ceremonies styled for your big day." },
    { number: "02", title: "Corporate Events", text: "Conferences, launches, seminars and award nights." },
    { number: "03", title: "Social Gatherings", text: "Birthdays, anniversaries, naming ceremonies and more." }
  ],

  // SAMPLE halls, capacities and prices
  halls: [
    { name: "The Grand Hall", capacity: 500, price: 600000, unit: "per event", features: ["Seats up to 500 guests", "Stage and sound system", "Air conditioning", "Bridal room"] },
    { name: "The Executive Hall", capacity: 200, price: 350000, unit: "per event", features: ["Seats up to 200 guests", "Projector and screen", "Air conditioning", "Backup power"] },
    { name: "The Garden Terrace", capacity: 100, price: 250000, unit: "per event", features: ["Seats up to 100 guests", "Open-air setting", "Lighting and decor space", "Parking"] }
  ],

  eventTypes: ["Wedding", "Corporate event", "Birthday", "Anniversary", "Other"],

  gallery: [
    // Add the client's own photo file names later, e.g. "photos/hall1.jpg"
    "", "", "", "", "", ""
  ],

  reviews: [
    // Leave empty until we have real reviews. Never use fake ones.
  ],

  booking: {
    holdHours: 24,        // date is held this long while waiting for the deposit
    depositPercent: 50,   // share of the hall price paid to confirm the date
    bankName: "Bank name here",           // SAMPLE
    accountName: "Account name here",     // SAMPLE
    accountNumber: "0000000000",          // SAMPLE
    currency: "₦"
  }
};
