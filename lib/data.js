// ============================================================
// Data layer – all section content lives here
// ============================================================

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Project Highlight", href: "#highlights" },
  { label: "Configuration", href: "#configuration" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location Advantage", href: "#location" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

export const heroSlides = [
  {
    id: 1,
    type: "video",
    src: "/videos/property-video.mp4",
    poster: "/images/discover/image_007.png",
    alt: "Sunteck Ultra World – Property Walkthrough Video",
  },
  {
    id: 2,
    type: "image",
    src: "/images/discover/image_002.png",
    alt: "Sunteck Ultra World – Aerial View of the Towers",
  },
  {
    id: 3,
    type: "image",
    src: "/images/discover/image_007.png",
    alt: "Sunteck Ultra World – Towers & Central Green",
  },
  {
    id: 4,
    type: "image",
    src: "/images/discover/image_005.png",
    alt: "Sunteck Ultra World – Clubhouse Entrance",
  },
  {
    id: 5,
    type: "image",
    src: "/images/discover/image_014.jpeg",
    alt: "Sunteck Ultra World – Sports Ground",
  },
  {
    id: 6,
    type: "image",
    src: "/images/discover/image_013.jpeg",
    alt: "Sunteck Ultra World – Luxury Living Room",
  },
];

export const projectHighlights = [
  {
    id: 1,
    icon: "🏠",
    title: "Ultra Spacious & Well-Designed Homes",
  },
  {
    id: 2,
    icon: "🌆",
    title: "World-Class Gated Community Living",
  },
  {
    id: 3,
    icon: "🌅",
    title: "Mesmerising Views",
  },
  {
    id: 4,
    icon: "🏛️",
    title: "Largest Clubhouse in Naigaon",
  },
  {
    id: 5,
    icon: "🌳",
    title: "150 Acres: The Largest Township of the Western Suburbs",
  },
  {
    id: 6,
    icon: "🍃",
    title: "10.2 Acres of Lush Green Expanse",
  },
];

export const configurations = [
  {
    id: 1,
    type: "1 Bed",
    description:
      "Experience the pinnacle of luxury living. Elevate your lifestyle with a perfect blend of comfort and extravagance.",
  },
  {
    id: 2,
    type: "2 Bed",
    description:
      "Indulge in the epitome of elegance with our lavish 2BHK flats. Immerse yourself in luxurious comforts, sophisticated finishes, and breathtaking views.",
  },
];

export const amenityCategories = ["All", "Leisure", "Sports & Fitness", "Kids & Family", "Lifestyle"];

export const amenities = [
  {
    id: 1,
    src: "/images/amenities/clubhouse-pool.jpg",
    caption: "Sunteck Club & Infinity Pool",
    desc: "The largest clubhouse in Naigaon, fronted by a resort-style pool deck.",
    icon: "clubhouse",
    category: "Leisure",
    size: "large",
  },
  {
    id: 2,
    src: "/images/amenities/swimming-pool.jpg",
    caption: "Swimming Pool",
    desc: "Temperature-friendly pool with a shallow zone for little swimmers.",
    icon: "pool",
    category: "Leisure",
  },
  {
    id: 3,
    src: "/images/amenities/gymnasium.jpg",
    caption: "Modern Gymnasium",
    desc: "Fully equipped fitness studio with free weights and cardio zone.",
    icon: "gym",
    category: "Sports & Fitness",
  },
  {
    id: 4,
    src: "/images/amenities/cricket-ground.jpg",
    caption: "Cricket Ground",
    desc: "A full-size turf ground surrounded by the township towers.",
    icon: "cricket",
    category: "Sports & Fitness",
    size: "wide",
  },
  {
    id: 5,
    src: "/images/amenities/yoga-lawn.jpg",
    caption: "Yoga & Meditation Lawn",
    desc: "Open green lawns for sunrise yoga and mindful mornings.",
    icon: "yoga",
    category: "Sports & Fitness",
  },
  {
    id: 6,
    src: "/images/amenities/basketball-court.jpg",
    caption: "Basketball Court",
    desc: "Outdoor court with professional flooring and night lighting.",
    icon: "basketball",
    category: "Sports & Fitness",
  },
  {
    id: 7,
    src: "/images/amenities/cycling-track.jpg",
    caption: "Cycling & Jogging Track",
    desc: "Tree-lined tracks that loop through the landscaped greens.",
    icon: "cycling",
    category: "Kids & Family",
  },
  {
    id: 8,
    src: "/images/amenities/kids-sand-play.jpg",
    caption: "Kids' Sand Play Area",
    desc: "Safe, supervised play zones designed for young explorers.",
    icon: "kids",
    category: "Kids & Family",
  },
  {
    id: 9,
    src: "/images/amenities/garden-swings.jpg",
    caption: "Garden & Swings",
    desc: "Part of 10.2 acres of lush green expanse for the whole family.",
    icon: "garden",
    category: "Kids & Family",
  },
  {
    id: 10,
    src: "/images/amenities/indoor-games.jpg",
    caption: "Indoor Games Lounge",
    desc: "Pool table, board games and a relaxed lounge to unwind.",
    icon: "games",
    category: "Leisure",
  },
  {
    id: 11,
    src: "/images/amenities/banquet-hall.jpg",
    caption: "Grand Banquet Hall",
    desc: "An elegant venue for celebrations, right inside the township.",
    icon: "banquet",
    category: "Lifestyle",
  },
  {
    id: 12,
    src: "/images/amenities/hi-street-retail.jpg",
    caption: "Hi-Street Retail",
    desc: "Shopping, dining and daily needs just steps from home.",
    icon: "retail",
    category: "Lifestyle",
  },
];

export const locationPoints = [
  { time: "5 MINS", place: "from Naigaon Station" },
  { time: "5 Mins", place: "from Juchandra Station" },
  { time: "20 MINS", place: "from Borivali" },
  { time: "", place: "Proposed Metro 2A, 7 & 10" },
  { time: "", place: "Bhayandar-Naigaon Sea Link" },
  { time: "", place: "Virar-Alibaug Multimodal Corridor" },
  { time: "", place: "East-West Bridge Connecting Naigaon East & West" },
];

export const galleryInterior = [
  { id: 1, src: "/images/discover/image_013.jpeg", alt: "Sunteck Ultra World – Living Room" },
  { id: 2, src: "/images/discover/image_012.jpeg", alt: "Sunteck Ultra World – Garden & Kids Play Area" },
  { id: 3, src: "/images/interior1.jpg", alt: "Interior – Velvet Living Room" },
  { id: 4, src: "/images/interior2.jpg", alt: "Interior – Master Bedroom Suite" },
];

export const galleryElevation = [
  { id: 1, src: "/images/discover/image_002.png", alt: "Sunteck Ultra World – Aerial View of the Towers" },
  { id: 2, src: "/images/discover/image_007.png", alt: "Sunteck Ultra World – Towers & Central Green" },
  { id: 3, src: "/images/discover/image_005.png", alt: "Sunteck Ultra World – Clubhouse Entrance" },
  { id: 4, src: "/images/discover/image_014.jpeg", alt: "Sunteck Ultra World – Sports Ground" },
];

export const galleryVideos = [
  {
    id: 1,
    type: "video",
    src: "/videos/property-video.mp4",
    poster: "/images/discover/image_007.png",
    title: "Sunteck Ultra World – Property Walkthrough",
  },
  {
    id: 2,
    type: "youtube",
    src: "https://www.youtube.com/embed/EygV2MtDvwQ?start=5",
    title: "Discover the Infinite Possibilities",
  },
  {
    id: 3,
    type: "youtube",
    src: "https://www.youtube.com/embed/CN2DFGwXqyQ",
    title: "Sunteck Ultra World – Township Tour",
  },
];

export const brandPortfolio = [
  { name: "Signature", tagline: "Uber Luxury" },
  { name: "Signia", tagline: "Ultra Luxury" },
  { name: "Sunteck City & Sunteck Park", tagline: "Premium Luxury" },
  { name: "Sunteck Beach Residences", tagline: "Marquee Seafront Living" },
  { name: "Sunteck Ultra World", tagline: "Aspirational Luxury Townships" },
  { name: "Sunteck Commercial", tagline: "Grade-A Commercial & Retail" },
];

// export const disclaimerText = `"The project namely "Sunteck ONEWorld" ("Project") is being developed by Sunteck Realty Limited ("Promoter"). The pictures, images, visuals, furniture, fixtures, specifications, and other details herein are the Promoter's conceptualized representation of proposed development of the Project and for reference purposes only. The layout plan, location of amenities, designs, elevation, and dimensions depicted herein are as per current sanctioned plans and approvals and are subject to further modification/change/revision/alteration in terms of various approvals, orders, directions, and/or regulations of the concerned/relevant authorities. *Terms & Conditions Apply.`;
