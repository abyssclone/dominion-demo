// config.js - all venue details live here.
// To reuse for another client, edit only this file.

const CONFIG = {
  venue: {
    name: "The Rollerbeats Centre",
    tagline: "Skate. Play. Celebrate.",
    description: "Your home for birthdays, parties and unforgettable fun in Ibadan.",
    address: "Ogunmola St, opposite UBA, Challenge, Ibadan",
    phone: "0000 000 0000",
    whatsapp: "2340000000000", // international format, no + or spaces
    email: "hello@example.com",
    hours: "Daily, 12pm - 10pm",
    instagram: "#",
    facebook: "#"
  },

  colors: {
    primary: "#FF5A36",    // orange
    secondary: "#2D7DFF",  // blue
    accent: "#FFC300",     // yellow
    fun: "#22C55E",        // green
    pink: "#FF4FA3",
    dark: "#1B1B3A",
    light: "#FFF8EE"
  },

  activities: [
    { icon: "🛼", title: "Roller Skating", text: "Sessions for kids and adults, all skill levels." },
    { icon: "🎱", title: "Games Room", text: "Pool table and arcade-style games." },
    { icon: "🎉", title: "Parties & Events", text: "Birthdays, school outings and corporate fun." },
    { icon: "🍕", title: "Snacks & Drinks", text: "Food and refreshments on site." }
  ],

  packages: [
    { name: "Skate Session", price: 5000, unit: "per person", features: ["2 hours skating", "Skate hire included", "Safety gear"] },
    { name: "Birthday Bash", price: 150000, unit: "per event", features: ["Up to 20 guests", "3 hours venue", "Party host", "Decorated space"] },
    { name: "Group / School Trip", price: 3500, unit: "per person", features: ["Minimum 15 people", "Supervised session", "Group photo"] }
  ],

  eventTypes: ["Birthday party", "Skating session", "School trip", "Corporate event", "Other"],

  gallery: [
    // Add real photo file names later, e.g. "photos/rink1.jpg"
    "", "", "", "", "", ""
  ],

  reviews: [
    // Leave empty until we have real reviews. Never use fake ones.
  ],

  booking: {
    holdHours: 24, // slot is held this long while waiting for payment
    bankName: "Bank name here",
    accountName: "Account name here",
    accountNumber: "0000000000",
    currency: "₦"
  }
};
