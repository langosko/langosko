/**
 * ============================================================
 *  data.js — YOUR CONTENT LIVES HERE
 *
 *  To add a new service:   copy an object in SERVICES and fill it in.
 *  To add a portfolio item: copy an object in PORTFOLIO and fill it in.
 *
 *  Image tips:
 *   - Use any public image URL, or drop a file into /public/images/
 *     and reference it as "/images/your-file.jpg"
 * ============================================================
 */

// -------------------------------------------------------
// AVAILABILITY STATUS
//
// Option A — edit this file:
//   Set AVAILABLE to true or false, re-upload to GitHub.
//
// Option B — update from your phone WITHOUT re-uploading (recommended):
//   1. Go to gist.github.com on your phone
//   2. Create a new PUBLIC gist, filename: availability.json
//   3. Content: {"available": true}   (or false when booked)
//   4. Click the file, then "Raw", copy that URL
//   5. Paste it below as AVAILABILITY_GIST_URL
//   From then on, just edit the Gist on your phone — no re-deploy needed.
// -------------------------------------------------------
export const AVAILABLE = true;
export const AVAILABILITY_GIST_URL = "";  // paste your Gist raw URL here

// -------------------------------------------------------
// SERVICES
// Each service shows as a card with an image.
// Fields:
//   id          unique short string
//   title       service name
//   summary     one-liner shown on the card
//   description full paragraph shown in the detail popup
//   price       simple price range shown on card and popup
//   image       representative image URL
//   includes    bullet-point list of what's included
// -------------------------------------------------------
export const SERVICES = [
  {
    id: "social",
    title: "Social Media Posts",
    summary: "Scroll-stopping graphics for Instagram, Facebook, LinkedIn & more.",
    description:
      "Custom-designed posts and stories tailored to your brand. Each piece is optimised for the platform's current format — so your feed looks intentional, not improvised. Copy suggestions included.",
    price: "€120 – €380",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    includes: [
      "Brand-aligned visual style",
      "Copy suggestions included",
      "Up to 2 revision rounds",
      "Delivered as PNG + source file",
      "Sizes for all major platforms",
    ],
  },
  {
    id: "poster",
    title: "Custom Posters",
    summary: "Event posters, promotional prints, and large-format artwork.",
    description:
      "Eye-catching poster design for events, gigs, exhibitions, and product launches. Print-ready files at 300 dpi, sized to your spec — from A4 to billboard.",
    price: "€80 – €340",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    includes: [
      "Print-ready PDF at 300 dpi",
      "Digital web version included",
      "Up to 3 revision rounds",
      "CMYK and RGB colour profiles",
      "Fonts licensed for print",
    ],
  },
  {
    id: "brand",
    title: "Brand Graphics",
    summary: "Logo, colour palette, typography — a cohesive visual identity.",
    description:
      "From a single logo to a full brand kit, I'll build a visual identity that looks consistent everywhere — website, socials, business cards, and beyond.",
    price: "€290 – €890",
    image: "https://images.unsplash.com/photo-1626785774625-0b1c2c4eab67?w=800&q=80",
    includes: [
      "Logo (3 variations + favicon)",
      "Colour palette & typography guide",
      "Brand usage guidelines PDF",
      "Business card design",
      "Social profile assets",
    ],
  },
  {
    id: "illustration",
    title: "Digital Illustration",
    summary: "Custom artwork, icons, and characters for any project.",
    description:
      "Hand-crafted digital illustrations for editorial, packaging, merchandise, or web. I work in a range of styles — from clean flat design to detailed painterly pieces.",
    price: "€150 – €1,100",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
    includes: [
      "Concept sketch for approval",
      "High-resolution final file",
      "Transparent PNG + layered source",
      "Up to 3 revision rounds",
      "Commercial usage rights",
    ],
  },
  {
    id: "print",
    title: "Print & Marketing",
    summary: "Flyers, brochures, business cards, and more.",
    description:
      "Professional print collateral that carries your brand into the real world. All files are print-ready, CMYK, and sent with a print specification sheet for easy production.",
    price: "€60 – €320",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80",
    includes: [
      "Print-ready PDF & source file",
      "CMYK colour conversion",
      "Bleed & crop marks included",
      "Up to 2 revision rounds",
      "Guidance for print ordering",
    ],
  },
  {
    id: "motion",
    title: "Motion & Reels",
    summary: "Short animated posts and story templates for social.",
    description:
      "Animated graphics and looping video templates for Instagram Reels, TikTok, and YouTube Shorts. Delivered as MP4 and editable templates.",
    price: "€140 – €580",
    image: "https://images.unsplash.com/photo-1574717024453-354056aafa98?w=800&q=80",
    includes: [
      "Up to 15-second animation",
      "MP4 export (1080×1080 & 9:16)",
      "Editable template file",
      "Sound design guidance",
      "1 revision round",
    ],
  },
];

// -------------------------------------------------------
// PORTFOLIO ITEMS
// Fields:
//   id          unique string
//   title       project name
//   category    must match a value in CATEGORIES below
//   client      optional client / brand name
//   year        e.g. "2024"
//   image       URL or /images/filename.jpg
//   description 1–2 sentences about the project
//   tools       array of tools / software used
// -------------------------------------------------------

export const CATEGORIES = ["All", "Social Media", "Poster", "Branding", "Illustration", "Print"];

export const PORTFOLIO = [
  {
    id: "p1",
    title: "Verdant — Brand Identity",
    category: "Branding",
    client: "Verdant Tea Co.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    description:
      "Full visual identity for an artisan tea brand — logo, packaging palette, and brand guide. Rooted in organic shapes and earthy tones.",
    tools: ["Illustrator", "Figma"],
  },
  {
    id: "p2",
    title: "Night Market Poster Series",
    category: "Poster",
    client: "Prague Street Collective",
    year: "2024",
    image: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?w=800&q=80",
    description:
      "Three-poster series for a monthly night market event. Bold typography, neon-on-dark palette, and hand-drawn texture overlays.",
    tools: ["Photoshop", "Illustrator"],
  },
  {
    id: "p3",
    title: "Bloom Instagram Pack",
    category: "Social Media",
    client: "Bloom Skincare",
    year: "2024",
    image: "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=800&q=80",
    description:
      "20-post social media pack for a natural skincare launch — cohesive feed aesthetic with soft botanical photography and minimal type.",
    tools: ["Figma", "Lightroom"],
  },
  {
    id: "p4",
    title: "Forest Folk — Icon Set",
    category: "Illustration",
    client: "Personal Project",
    year: "2023",
    image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800&q=80",
    description:
      "24 custom illustrated icons inspired by forest flora and fauna. Designed for use in apps, packaging, and educational materials.",
    tools: ["Procreate", "Illustrator"],
  },
  {
    id: "p5",
    title: "Cycle Studio — Flyer Campaign",
    category: "Print",
    client: "Cycle Studio Prague",
    year: "2024",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
    description:
      "Seasonal flyer campaign for a boutique cycling studio. High-contrast photography composited with bold geometric overlays.",
    tools: ["Photoshop", "InDesign"],
  },
  {
    id: "p6",
    title: "Lune Bakery — Brand & Socials",
    category: "Branding",
    client: "Lune Bakery",
    year: "2023",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
    description:
      "Warm, artisanal brand identity plus a 10-post Instagram starter pack for a neighbourhood bakery.",
    tools: ["Figma", "Illustrator", "Lightroom"],
  },
  {
    id: "p7",
    title: "Pulse — Reel Template Pack",
    category: "Social Media",
    client: "Pulse Fitness",
    year: "2024",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    description:
      "Five animated Reel templates for a fitness brand — energetic transitions, bold titling, and on-brand colour palette.",
    tools: ["After Effects", "Figma"],
  },
  {
    id: "p8",
    title: "Wild Roots — Festival Poster",
    category: "Poster",
    client: "Wild Roots Festival",
    year: "2023",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
    description:
      "A2 poster for an outdoor music festival. Illustrated landscape silhouette with layered type hierarchy.",
    tools: ["Illustrator", "Photoshop"],
  },
  {
    id: "p9",
    title: "Mosaic — Illustrated City Map",
    category: "Illustration",
    client: "Mosaic Culture Magazine",
    year: "2024",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80",
    description:
      "Double-page illustrated city map for a culture magazine feature — isometric style with hand-drawn landmarks.",
    tools: ["Procreate", "Illustrator"],
  },
];
