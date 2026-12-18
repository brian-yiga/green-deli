/**
 * Independence Trade Show 2026 & Hero Video Highlights Data Configuration
 * 
 * Update video file paths, poster images, titles, and links in this central file.
 * Changes here will automatically update the Home Page and Gallery Page components.
 */

// 1. Top 3 Video Showcase Cards (Rendered right below the Hero Section)
export const heroVideoHighlights = [
  {
    id: "hero-vid-1",
    title: "Flava Meats",
    count: "Flava Meats Highlights",
    video: "/category-videos/flava-meats-vid1.mp4",
    img: "/video-thumbs/flava-thumb.png",
    link: "/gallery#flava-meats-vibes",
  },
  {
    id: "hero-vid-2",
    title: "Farm Sourcing",
    count: "Field Operations",
    video: "/category-videos/video-2.mp4",
    img: "/video-thumbs/thumb-2.png",
    link: "/shop?category=farm-sourcing",
  },
  {
    id: "hero-vid-3",
    title: "Trade Show Reel",
    count: "Lugogo Grounds 2026",
    video: "/assets/uma-trade-show/uma-video.mp4",
    img: "/video-thumbs/thumb-3.png",
    link: "/gallery#trade-show-section",
  },
];

// 2. Sub-Hero Event Section: 2-Column Featured Video Grid (Home Page)
export const tradeShowFeaturedVideos = [
  {
    id: "featured-reel-1",
    title: "Exhibition Booth Showcase",
    subtitle: "Lugogo Show Grounds • Live Booth Walkthrough",
    video: "/assets/uma-trade-show/uma-video.mp4",
    poster: "/video-thumbs/uma-video-thumb.png",
    aspectRatio: "aspect-[9/16]", // Reels / vertical video format
  },
  {
    id: "featured-reel-2",
    title: "Trade Show Highlights",
    subtitle: "Lugogo Grounds • Live Exhibition Footage",
    video: "/trade-show-vid.mp4",
    poster: "/video-thumbs/uma-video-thumb2.png",
    aspectRatio: "aspect-[9/16]",
  },
];

// 3. Dedicated Gallery Section: Independence Trade Show 2026
export const tradeShowGallery = {
  sectionTitle: "Independence Trade Show 2026",
  badge: "Featured Event • October 2026",
  location: "Lugogo Show Grounds • Kampala",
  description:
    "Highlights and live footage from our booth at the Lugogo Trade Show Grounds opposite Little Ritz. Explore our photo gallery and video reels showcasing customer tasting sessions, live product demos, and our full organic spice lineup.",
  
  // Event Video Reels
  videos: [
    {
      id: "gallery-reel-1",
      src: "/assets/uma-trade-show/uma-video.mp4",
      poster: "/video-thumbs/uma-video-thumb.png",
      title: "Exhibition Booth Showcase",
      badge: "Reel 1",
    },
    {
      id: "gallery-reel-2",
      src: "/trade-show-vid.mp4",
      poster: "/video-thumbs/uma-video-thumb2.png",
      title: "Trade Show Highlights",
      badge: "Reel 2",
    },
    {
      id: "gallery-reel-3",
      src: "/assets/uma-trade-show/uma-video2.mp4",
      poster: "/video-thumbs/uma-video-thumb3.png",
      title: "Live Product Demos & Customer Interactions",
      badge: "Reel 3",
    },
  ],

  // Event Photo Gallery
  photos: [
    { id: "photo-1", src: "/assets/uma-trade-show/uma1.jpeg", alt: "Trade Show Booth Display 1" },
    { id: "photo-2", src: "/assets/uma-trade-show/uma2.jpeg", alt: "Trade Show Customer Tasting 2" },
    { id: "photo-3", src: "/assets/uma-trade-show/uma3.jpeg", alt: "Trade Show Product Showcase 3" },
    { id: "photo-4", src: "/assets/uma-trade-show/uma4.jpeg", alt: "Trade Show Live Demo 4" },
    { id: "photo-5", src: "/assets/uma-trade-show/uma5.jpeg", alt: "Trade Show Team & Visitors 5" },
    { id: "photo-6", src: "/assets/uma-trade-show/uma6.jpeg", alt: "Trade Show Organic Lineup 6" },
    { id: "photo-7", src: "/assets/uma-trade-show/uma7.jpeg", alt: "Trade Show Exhibition Floor 7" },
    { id: "photo-8", src: "/assets/uma-trade-show/uma8.jpeg", alt: "Trade Show Special Pack Offers 8" },
  ],

  // Social Channels
  socialLinks: {
    tiktok: "https://www.tiktok.com/@Greendeli256",
    instagram: "https://www.instagram.com/greendelispices?igsi=MXhjZTlkNmZ3N3Y4ag==",
  },
};

// 4. Dedicated Gallery Section: October Grill Wars Highlights
export const octoberGrillWarsGallery = {
  sectionTitle: "October Grill Wars Highlights",
  badge: "Featured Event • October 2026",
  location: "Shisha Nyama • Bugolobi, Kampala",
  editionTag: "October Edition Live Recap",
  description:
    "The heat was on! Green Deli Spices powered the flames at the October edition of Grill Wars. Watch the live competition video reel and browse through all the exclusive photo highlights capturing the grill masters, customer tasting sessions, and our signature spice collection in action.",
  video: {
    src: "/assets/gallery/grill-wars/october/oct-video.mp4",
    poster: "/assets/gallery/grill-wars/october/oct-vid-thumb.png",
    title: "October Grill Wars Live Reel",
    subtitle: "Live Action, Sizzling Flames & Artisanal Spices",
  },
  featuredPhoto: {
    src: "/assets/gallery/grill-wars/october/oct-1.jpeg",
    alt: "October Grill Wars Featured Photo",
    title: "October Grill Wars Live",
    subtitle: "Artisanal Spices Fueling the Flames at Shisha Nyama",
  },
  photos: [
    { id: "oct-photo-1", src: "/assets/gallery/grill-wars/october/oct-1.jpeg", alt: "October Grill Wars Photo 1" },
    { id: "oct-photo-2", src: "/assets/gallery/grill-wars/october/oct-2.jpeg", alt: "October Grill Wars Photo 2" },
    { id: "oct-photo-3", src: "/assets/gallery/grill-wars/october/oct-3.jpeg", alt: "October Grill Wars Photo 3" },
    { id: "oct-photo-4", src: "/assets/gallery/grill-wars/october/oct-4.jpeg", alt: "October Grill Wars Photo 4" },
    { id: "oct-photo-5", src: "/assets/gallery/grill-wars/october/oct-5.jpeg", alt: "October Grill Wars Photo 5" },
    { id: "oct-photo-6", src: "/assets/gallery/grill-wars/october/oct-6.jpeg", alt: "October Grill Wars Photo 6" },
    { id: "oct-photo-7", src: "/assets/gallery/grill-wars/october/oct-7.jpeg", alt: "October Grill Wars Photo 7" },
    { id: "oct-photo-8", src: "/assets/gallery/grill-wars/october/oct-8.jpeg", alt: "October Grill Wars Photo 8" },
    { id: "oct-photo-9", src: "/assets/gallery/grill-wars/october/oct-9.jpeg", alt: "October Grill Wars Photo 9" },
    { id: "oct-photo-10", src: "/assets/gallery/grill-wars/october/oct-10.jpeg", alt: "October Grill Wars Photo 10" },
    { id: "oct-photo-11", src: "/assets/gallery/grill-wars/october/oct-11.jpeg", alt: "October Grill Wars Photo 11" },
    { id: "oct-photo-12", src: "/assets/gallery/grill-wars/october/oct-12.jpeg", alt: "October Grill Wars Photo 12" },
    { id: "oct-photo-13", src: "/assets/gallery/grill-wars/october/oct-13.jpeg", alt: "October Grill Wars Photo 13" },
    { id: "oct-photo-14", src: "/assets/gallery/grill-wars/october/oct-14.jpeg", alt: "October Grill Wars Photo 14" },
    { id: "oct-photo-15", src: "/assets/gallery/grill-wars/october/oct-15.jpeg", alt: "October Grill Wars Photo 15" },
    { id: "oct-photo-16", src: "/assets/gallery/grill-wars/october/oct-16.jpeg", alt: "October Grill Wars Photo 16" },
  ],
  socialLinks: {
    tiktok: "https://www.tiktok.com/@Greendeli256",
    instagram: "https://www.instagram.com/greendelispices?igsi=MXhjZTlkNmZ3N3Y4ag==",
  },
};

// 5. Dedicated Gallery Section: November Grill Wars Highlights
export const novemberGrillWarsGallery = {
  sectionTitle: "November Grill Wars Highlights",
  badge: "Featured Event",
  location: "Shisa Nyama Village • Bugolobi, Kampala",
  editionTag: "Grill Wars Edition XII Recap",
  description:
    "The heat was on! Grill Wars Edition XII at Shisa Nyama Village delivered sizzling master cook-offs and unforgettable flavor battles. Relive all the action across our 5 official video reels showcasing the live grilling sessions, customer tasting reactions, and Green Deli's signature spice collection powering the flames.",
  featuredVideo: {
    src: "/category-videos/November-GrillWars/video2.mp4",
    poster: "/category-videos/November-GrillWars/video-thumb2.png",
    title: "November Grill Wars Feature Reel",
    subtitle: "Edition XII Live Action, Sizzling Flames & Green Deli Spices",
  },
  videos: [
    {
      id: "nov-reel-1",
      src: "/category-videos/November-GrillWars/video1.mp4",
      poster: "/category-videos/November-GrillWars/video-thumb1.png",
      title: "Grill Wars Action",
      subtitle: "Live Grilling & Sizzle",
      badge: "Reel 1",
    },
    {
      id: "nov-reel-2",
      src: "/category-videos/November-GrillWars/video2.mp4",
      poster: "/category-videos/November-GrillWars/video-thumb2.png",
      title: "November Grill Wars Feature",
      subtitle: "Flames, Flavors & Master Chefs",
      badge: "Feature Reel",
    },
    {
      id: "nov-reel-3",
      src: "/category-videos/November-GrillWars/video3.mp4",
      poster: "/category-videos/November-GrillWars/video-thumb3.png",
      title: "Flame & Flavor Showcase",
      subtitle: "Spices Powering the Grill",
      badge: "Reel 3",
    },
    {
      id: "nov-reel-4",
      src: "/category-videos/November-GrillWars/video4.mp4",
      poster: "/category-videos/November-GrillWars/video-thumb4.png",
      title: "Master Grilling Cook-off",
      subtitle: "Behind the Smoke & Heat",
      badge: "Reel 4",
    },
    {
      id: "nov-reel-5",
      src: "/category-videos/November-GrillWars/video5.mp4",
      poster: "/category-videos/November-GrillWars/video-thumb5.png",
      title: "Tasting & Crowd Reactions",
      subtitle: "The Ultimate Green Deli Experience",
      badge: "Reel 5",
    },
  ],
  socialLinks: {
    tiktok: "https://www.tiktok.com/@Greendeli256",
    instagram: "https://www.instagram.com/greendelispices?igsi=MXhjZTlkNmZ3N3Y4ag==",
  },
};

// 6. Dedicated Gallery Section: Flava. Meats. Vibes! Highlights
export const flavaMeatsGallery = {
  sectionTitle: "Flava. Meats. Vibes! Highlights",
  badge: "Official Spice Sponsor • Dec 13, 2026",
  location: "Kampala Rugby Grounds • Kampala",
  editionTag: "Journey Through Flavourland Recap",
  description:
    "Green Deli Spices proudly powered the flames as the Official Spice Sponsor at Flava! Meats! Vibes! on December 13th at the Kampala Rugby Grounds. From 10 pitmasters grilling spice-marinated cuts to live music, DJs, and family fun, relive the sights and sizzle across our official event videos and gallery flyers below.",
  videos: [
    {
      id: "flava-reel-1",
      src: "/category-videos/flava-meats-vid1.mp4",
      poster: "/video-thumbs/flava-thumb2.png",
      title: "Green Deli Marinade & Grill Prep",
      subtitle: "Paprika, Dry Soy Sauce, Garlic, Ginger, Onion & Black Pepper",
      badge: "Reel 1",
    },
    {
      id: "flava-reel-2",
      src: "/category-videos/flava-meats-vid2.mp4",
      poster: "/video-thumbs/flava-thumb1.png",
      title: "Flava. Meats. Vibes Live Highlights",
      subtitle: "Sizzling Cuts, Flames & Pitmaster Action",
      badge: "Reel 2",
    },
    {
      id: "flava-reel-3",
      src: "/category-videos/flava-meats-vid.mp4",
      poster: "/video-thumbs/flava-thumb.png",
      title: "Journey Through Flavourland",
      subtitle: "Kampala Rugby Grounds • Official Spice Sponsor",
      badge: "Reel 3",
    },
  ],
  photos: [
    {
      id: "flava-photo-1",
      src: "/assets/events/flava-meat1.jpeg",
      alt: "Flava. Meats. Vibes — Green Deli Official Spice Sponsor, Dec 13th at Kampala Rugby Grounds",
    },
    {
      id: "flava-photo-2",
      src: "/assets/events/flava-meat2.jpeg",
      alt: "Flava. Meats. Vibes All You Can Eat Pork, Beef, Goat, Chicken and Sides",
    },
    {
      id: "flava-photo-3",
      src: "/assets/events/flava-meat3.jpeg",
      alt: "Flava. Meats. Vibes Music and Entertainment with Almost Famous DJs and Cajon Music House",
    },
    {
      id: "flava-photo-4",
      src: "/assets/events/flava-meat4.jpeg",
      alt: "Flava. Meats. Vibes Games and Family Fun — Kids 10 and Below Free Entry",
    },
    {
      id: "flava-photo-5",
      src: "/assets/events/flava-meat5.jpeg",
      alt: "Flava. Meats. Vibes Official Event Booking Poster",
    },
  ],
  socialLinks: {
    tiktok: "https://www.tiktok.com/@Greendeli256",
    instagram: "https://www.instagram.com/greendelispices?igsi=MXhjZTlkNmZ3N3Y4ag==",
  },
};

// 7. Home Page Feature for Upcoming Event: Grill Wars Edition XIII (Dec 19th)
export const grillWars13Feature = {
  badge: "Upcoming Event • Tomorrow, Saturday Dec 19th",
  title: "Grill Wars Edition XIII: Kasuku vs. Nalongo Lewis!",
  subtitle:
    "Catch Nile Special Stout Presents Grill Wars Edition XIII tomorrow, Saturday, December 19th from 2:00 PM at Shisa Nyama Village. Proudly sponsored by Green Deli Spices — come marinate like a pro and watch who rules the grill!",
  featuredPhoto: {
    src: "/assets/events/kasuku.jpeg",
    alt: "Grill Wars Edition XIII - Kasuku vs Nalongo Lewis on Saturday December 19th at Shisa Nyama Village",
    title: "Kasuku vs. Nalongo Lewis",
    subtitle: "Sat, Dec 19th • 2:00 PM • Shisa Nyama Village",
  },
  video: {
    src: "/category-videos/kasuku-vid.mp4",
    poster: "/video-thumbs/kasuku-event.png",
    title: "Grill Wars Edition XIII Preview",
    subtitle: "Kasuku vs. Nalongo Lewis • Shisa Nyama Village",
  },
};

// 8. Home Page Feature for Grill Wars Edition XII (Archived Reference)
export const grillWars12Feature = {
  featuredPhoto: {
    src: "/video-thumbs/grill-wars12-thumb.png",
    alt: "Grill Wars Edition XII - Mathew Nabwiso vs Eleanor Nabwiso at Shisa Nyama Village",
    title: "Mathew Nabwiso vs. Eleanor Nabwiso",
    subtitle: "Edition XII Battle • Shisa Nyama Village",
  },
  video: {
    src: "/category-videos/November-GrillWars/video2.mp4",
    poster: "/category-videos/November-GrillWars/video-thumb2.png",
    title: "November Grill Wars Feature Reel",
    subtitle: "Edition XII Live Action & Sizzling Flames",
  },
};

export const flavaMeatsVibesFeature = {
  badge: "Proudly Sponsored by Green Deli as the Official Spice Sponsor • Dec 13th",
  title: "Flava! Meats! Vibes!: Journey Through Flavourland!",
  subtitle:
    "Saturday, Dec 13th (11 AM – 8 PM) at Kampala Rugby Grounds. All-you-can-eat cuts from 10 pitmasters, Green Deli spice-marinated meats, live music, and family fun.",
  ticketUrl: "https://www.quicket.co.ug/events/400286-flava-meats-vibes/",
  qrCode: {
    src: "/assets/events/flava-meat5.jpeg",
    alt: "Flava. Meats. Vibes Quicket advance ticket QR code",
    title: "Book Advance Tickets",
    subtitle: "Advance Tickets Only • via Quicket",
  },
  video: {
    src: "/category-videos/flava-meats-vid1.mp4",
    poster: "/video-thumbs/flava-thumb.png",
    title: "Green Deli Marinade & Grill Prep",
    subtitle: "Paprika, Dry Soy Sauce, Garlic, Ginger, Onion & Black Pepper",
  },
  flyers: [
    {
      src: "/assets/events/flava-meat1.jpeg",
      alt: "Flava. Meats. Vibes — Green Deli Official Spice Sponsor, Dec 13th at Kampala Rugby Grounds",
      title: "Official Spice Sponsor Flyer",
      subtitle: "Dec 13th • 11 AM – 8 PM • Kampala Rugby Grounds",
    },
    {
      src: "/assets/events/flava-meat2.jpeg",
      alt: "Flava. Meats. Vibes All You Can Eat Pork, Beef, Goat, Chicken and Sides",
      title: "All You Can Eat Grill",
      subtitle: "Pork, Beef, Goat, Chicken & Sides (11 AM – 8 PM)",
    },
    {
      src: "/assets/events/flava-meat3.jpeg",
      alt: "Flava. Meats. Vibes Music and Entertainment with Almost Famous DJs and Cajon Music House",
      title: "Music & Entertainment",
      subtitle: "Almost Famous DJs, Cajon Music House & Live Acts",
    },
    {
      src: "/assets/events/flava-meat4.jpeg",
      alt: "Flava. Meats. Vibes Games and Family Fun — Kids 10 and Below Free Entry",
      title: "Games & Family Fun",
      subtitle: "Kids 10 & Below Free Entry • Bouncing Castles & Chaperones",
    },
    {
      src: "/assets/events/flava-meat5.jpeg",
      alt: "Flava. Meats. Vibes Advance Tickets QR Code on Quicket",
      title: "Advance Tickets QR Code",
      subtitle: "Book Now on Quicket",
    },
  ],
};
