export type BusinessType = "generic" | "hotel" | "pension" | "cottage" | "restaurant" | "mechanic" | "salon";

export type Service = {
  title: string;
  description: string;
  price?: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Testimonial = {
  name: string;
  role?: string;
  text: string;
  stars?: number; // 1–5, defaults to 5
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type Room = {
  title: string;
  description: string;
  price: string;
  imageUrl?: string;
  features?: string[];
  bookingUrl?: string;
};

export type SocialLinks = {
  facebook?: string;
  instagram?: string;
  tiktok?: string;
};

export type BusinessConfig = {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  hours: string;
  primaryColor: string; // hex color e.g. "#2563eb"
  businessType?: BusinessType; // controls which sections and CTAs appear
  services: Service[];
  socialLinks: SocialLinks;
  googleMapsEmbedUrl?: string;
  // Hero
  heroImageUrl?: string;  // URL to a background photo for the hero section
  heroImageAlt?: string;
  // Booking platforms (hotel / pension / cottage)
  bookingComUrl?: string;   // e.g. "https://www.booking.com/hotel/ro/..."
  airbnbUrl?: string;       // e.g. "https://www.airbnb.com/rooms/..."
  // Contact form — get a free key at https://web3forms.com
  web3formsKey?: string;
  // WhatsApp floating button — Romanian format: "40722000000" (no + or spaces)
  whatsapp?: string;
  // Optional sections — if omitted the section is not rendered
  gallery?: string[];       // array of image URLs
  testimonials?: Testimonial[];
  faq?: FAQItem[];
  rooms?: Room[];           // for hotels, pensions, cottages
  // About section
  bulletPoints?: string[];
  stats?: Stat[];
};

export const business: BusinessConfig = {
  name: "Pension GreenHouse",
  tagline: "Enjoy Sibiu!",
  description:
    "Pension GreenHouse se găsește în Sibiu, la 3,1 km de Piața Unirii, și oferă facilități de grătar și vedere la grădină. Această pensiune de 2 stele oferă WiFi gratuit, o grădină și o terasă, cu parcare privată la locație. Aeroportul Internațional Sibiu se află la doar 1 km distanță.",
  phone: "0269 227 800",
  email: "office.greenhouse@gmail.com",
  address: "E.A. Bieltz 67",
  city: "Sibiu",
  hours: "De completat după confirmarea proprietarului",
  primaryColor: "#2d6a4f",
  businessType: "pension",

  bookingComUrl: "https://www.booking.com/hotel/ro/greenhouse.ro.html",

  heroImageUrl: "https://i.postimg.cc/6QBnW1sd/263796468.jpg",
  heroImageAlt: "Vedere exterioară Pension GreenHouse Sibiu",

  services: [
    {
      title: "Parcare privată",
      description: "Pensiunea dispune de parcare privată gratuită pentru toți oaspeții.",
    },
    {
      title: "Cafea & ceai în cameră",
      description: "Fiecare cameră este dotată cu aparat de preparare a ceaiului și cafelei.",
    },
    {
      title: "Grătar",
      description: "Pensiunea dispune de facilități de grătar disponibile oaspeților.",
    },
    {
      title: "Pet Friendly",
      description: "Animelele de companie sunt binevenite la Pension GreenHouse.",
    },
  ],

  socialLinks: {
    facebook: "https://www.facebook.com/p/GreenHouse-Pension-Sibiu-Hermannstadt-100063293706287/",
  },

  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.002338847144!2d24.117449212332573!3d45.79118087096059!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x474c67f9dee865f1%3A0x97a17c5a2a2d4290!2sPension%20GreenHouse%20Hotel!5e0!3m2!1sen!2sro!4v1776875142789!5m2!1sen!2sro",

  bulletPoints: [
    "Aproape de centrul orașului și de aeroport — la 3,1 km de Piața Unirii și 1 km de aeroport",
    "Stații de autobuz și magazine la distanță de mers pe jos",
    "Zonă liniștită, ideală pentru odihnă",
  ],

  stats: [
    { value: "8.0★", label: "Rating Booking" },
    { value: "3,1 km", label: "Piața Unirii" },
    { value: "3,6 km", label: "Turnul Sfatului" },
    { value: "1 km", label: "Aeroport Sibiu" },
  ],

  rooms: [
    {
      title: "Cameră dublă sau twin",
      description: "Cameră de 16 m² cu două paturi de o persoană, vedere la grădină sau curte interioară.",
      price: "de la X RON/noapte",
      features: ["16 m²", "Bucătărie privată", "Baie privată", "Vedere la grădină", "TV cu ecran plat", "Mașină de cafea", "WiFi gratuit"],
      imageUrl: "https://i.postimg.cc/Gph0Fdw1/361848987.jpg",
    },
  ],

  testimonials: [
    {
      name: "Zdrenghea",
      role: "Recenzie Booking.com",
      stars: 5,
      text: "Curățenie, liniște și personalul foarte amabil. Cu siguranță voi reveni!",
    },
    {
      name: "Andreir1993",
      role: "Recenzie Booking.com",
      stars: 5,
      text: "Aproape de aeroport, toaletă curată, duș, prosoape, loc unde poți mânca liniștit, fierbător, frigider și paturi plăcute.",
    },
    {
      name: "Alina",
      role: "Recenzie Booking.com",
      stars: 5,
      text: "Locație de excepție, pet friendly, super. Cu siguranță vom reveni cu drag!",
    },
  ],

  faq: [
    {
      question: "La ce oră este check-in și check-out?",
      answer: "De completat după confirmarea proprietarului.",
    },
    {
      question: "Este micul dejun inclus în tarif?",
      answer: "De completat după confirmarea proprietarului.",
    },
    {
      question: "Acceptați animale de companie?",
      answer: "Da, pensiunea este pet friendly. Animalele de companie sunt binevenite.",
    },
    {
      question: "Există parcare la pensiune?",
      answer: "Da, oferim parcare proprie gratuită pentru toți oaspeților.",
    },
  ],

  gallery: [
    "https://i.postimg.cc/k57KJhr2/263796337.jpg",
    "https://i.postimg.cc/43XVfFCc/263796460.jpg",
    "https://i.postimg.cc/6QBnW1sd/263796468.jpg",
    "https://i.postimg.cc/yN7c1rqZ/263796504.jpg",
    "https://i.postimg.cc/6QBnW1sn/361848985.jpg",
    "https://i.postimg.cc/LsmL90dk/361849005.jpg",
    "https://i.postimg.cc/BvNDXcsj/361849010.jpg",
    "https://i.postimg.cc/R0GfNQ93/361849126.jpg",
    "https://i.postimg.cc/1zM6fcPn/361849136.jpg",
    "https://i.postimg.cc/Gph0Fdw1/361848987.jpg",
  ],
};
