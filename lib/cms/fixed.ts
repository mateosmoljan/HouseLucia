/** Strings that are written directly in components today, identical on every language. */
export const fixedCopy = {
  brandHouse: "House",
  brandLucia: "Lucia",
  logoAlt: "House Lucia",
  houseGalleryKicker: "House Lucia",
  houseGalleryTitle: "House Lucia",
  nightPrice: "190 €",
  calendarTitle: "House Lucia",
  sslAlt: "Secure connection",
  contact: {
    nameLabel: "Name",
    emailLabel: "Email",
    invalidEmail: "Please enter a valid email address",
    phoneFallback: "Phone",
    inquiryLabel: "Inquiry",
    disclaimer:
      "The content of this form will be sent directly to the e-mail address of the owner of accommodation and is used exclusively for sending inquiries about booking of listed property.",
    send: "Send Inquiry",
    sent: "Successfully sent",
    holidayHome: "Holiday Home",
    holidayHomeValue: "Holiday home",
    holidayHomeOption: "House Lucia",
    adults: "Adults",
    children: "Children",
    arrival: "Arrival*",
    departure: "Departure*",
    personName: "Sabina Smoljan",
    role: "contact person",
    addressLabel: "Address:",
    address: "Antonio Smareglia 50, Vodnjan",
    emailWord: "Email:",
    email: "houseluciainfo@gmail.com",
    weSpeak: "We Speak:",
    languages: "Croatian, English, German, Italian",
  },
  footer: {
    personName: "Sabina Smoljan",
    address: "Antonio Smareglia 50, Vodnjan",
    email: "houseluciainfo@gmail.com",
    facebook: "ⓕ Facebook",
    instagram: "🅾 Instagram",
  },
  payments: [
    "Cash (upon arrival) ",
    "Bank Transfer (Internet Banking)",
    "Revolut",
    "PayPal",
  ],
};

export const defaultDistanceKm = [7, 7, 0.5, 1, 1.2, 2.1, 2.1, 1.5, 2.6, 1.5, 0.7, 17.9];

export const defaultCategorizationValues = ["⭐⭐⭐⭐⭐", "12 persons"];

export const defaultPriceRows = [
  { period: "02.01. - 12.01.", price: 0, persons: 12, stay: 7 },
  { period: "13.01. - 31.01.", price: 0, persons: 12, stay: 7 },
  { period: "01.02. - 31.03.", price: 0, persons: 12, stay: 7 },
  { period: "01.04. - 30.04.", price: 0, persons: 12, stay: 7 },
  { period: "01.05. - 31.05.", price: 0, persons: 12, stay: 7 },
  { period: "01.06. - 30.06.", price: 0, persons: 12, stay: 7 },
  { period: "01.07. - 31.08.", price: 0, persons: 12, stay: 7 },
  { period: "01.09. - 12.09.", price: 0, persons: 12, stay: 7 },
  { period: "13.09. - 22.09.", price: 0, persons: 12, stay: 7 },
  { period: "23.09. - 30.09.", price: 0, persons: 12, stay: 7 },
  { period: "01.10. - 30.10.", price: 0, persons: 12, stay: 7 },
  { period: "01.11. - 31.11.", price: 0, persons: 12, stay: 7 },
  { period: "01.12. - 22.12.", price: 0, persons: 12, stay: 7 },
  { period: "23.12. - 27.8.", price: 0, persons: 12, stay: 7 },
  { period: "28.12. - 01.01.", price: 0, persons: 12, stay: 7 },
];

export type FixedCopy = typeof fixedCopy;
export type PriceRow = (typeof defaultPriceRows)[number];
