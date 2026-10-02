// ─── Projects ───────────────────────────────────────────────────────────────
export const projects = [
  {
    id: "modern-villa",
    name: "Modern Villa",
    type: "Residential",
    category: "residential",
    location: "Hyderabad, India",
    area: "3,500 sq.ft",
    services: ["Planning", "BIM", "3D Visualization"],
    image: "/images/01-home-hero.jpg.png",
    description:
      "A contemporary residential project designed around natural light, efficient circulation, functional spaces and coordinated architectural documentation.",
    tags: ["Revit", "AutoCAD", "Lumion"],
    year: "2024",
  },
  {
    id: "commercial-office",
    name: "Commercial Office",
    type: "Commercial",
    category: "commercial",
    location: "Bangalore, India",
    area: "12,000 sq.ft",
    services: ["Structural Design", "BIM", "Construction Planning"],
    image: "/images/04-projects.jpg.png",
    description:
      "A modern multi-floor commercial office complex with full BIM coordination, structural analysis and construction documentation.",
    tags: ["ETABS", "Revit", "Navisworks"],
    year: "2024",
  },
  {
    id: "industrial-warehouse",
    name: "Industrial Warehouse",
    type: "Industrial",
    category: "industrial",
    location: "Pune, India",
    area: "45,000 sq.ft",
    services: ["Structural Design", "Steel Structure", "Construction Planning"],
    image: "/images/07-structural-design.jpg.png",
    description:
      "Large-span industrial warehouse with pre-engineered steel structure, foundation design and detailed construction documentation.",
    tags: ["STAAD.Pro", "AutoCAD", "Excel"],
    year: "2023",
  },
  {
    id: "apartment-complex",
    name: "Apartment Complex",
    type: "Residential",
    category: "residential",
    location: "Chennai, India",
    area: "28,000 sq.ft",
    services: ["Planning", "Structural Design", "BIM"],
    image: "/images/08-house-planning.jpg.png",
    description:
      "G+5 apartment complex with full RCC structural design, Revit BIM model and coordinated MEP documentation.",
    tags: ["Revit", "ETABS", "SAFE"],
    year: "2023",
  },
  {
    id: "bim-coordination",
    name: "BIM Coordination",
    type: "BIM",
    category: "bim",
    location: "Mumbai, India",
    area: "22,000 sq.ft",
    services: ["BIM Coordination", "Clash Detection", "MEP"],
    image: "/images/06-bim-3d.jpg.png",
    description:
      "Full federated BIM model with architecture, structure and MEP coordination, clash detection and construction issue resolution.",
    tags: ["Revit", "Navisworks", "BIM 360"],
    year: "2024",
  },
  {
    id: "rcc-structure",
    name: "RCC Structure",
    type: "Structural",
    category: "structural",
    location: "Delhi, India",
    area: "8,500 sq.ft",
    services: ["Structural Analysis", "RCC Design", "Drawings"],
    image: "/images/05-projectdetail.jpg.png",
    description:
      "Complete RCC structural design for a G+3 building including column, beam, slab and foundation design with structural drawings.",
    tags: ["ETABS", "SAFE", "AutoCAD"],
    year: "2023",
  },
];

// ─── Services ────────────────────────────────────────────────────────────────
export const services = [
  {
    id: "structural-design",
    title: "Structural Design",
    icon: "Building2",
    description: "RCC, steel, foundation design and structural analysis workflows.",
    details: [
      "RCC beam, column & slab design",
      "Steel structure design",
      "Foundation & footing design",
      "Load analysis & combinations",
      "Structural drawings & details",
    ],
    software: ["ETABS", "STAAD.Pro", "SAFE", "AutoCAD"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "bim-3d",
    title: "BIM & 3D Modeling",
    icon: "Layers",
    description: "Revit modeling, coordination, documentation and clash detection.",
    details: [
      "Architectural & structural Revit models",
      "MEP coordination",
      "Clash detection with Navisworks",
      "Drawing & schedule generation",
      "BIM 360 collaboration",
    ],
    software: ["Revit", "Navisworks", "BIM 360", "AutoCAD"],
    color: "from-cyan-500/20 to-teal-500/20",
  },
  {
    id: "architectural-planning",
    title: "Architectural Planning",
    icon: "PenTool",
    description: "Floor plans, elevations, sections and 3D concepts.",
    details: [
      "Residential & commercial floor plans",
      "Elevation & section drawings",
      "Site planning & layout",
      "3D conceptual design",
      "Permit & approval drawings",
    ],
    software: ["AutoCAD", "Revit", "SketchUp"],
    color: "from-violet-500/20 to-purple-500/20",
  },
  {
    id: "quantity-estimation",
    title: "Quantity Estimation",
    icon: "Calculator",
    description: "BOQ, quantity takeoff, cost documentation and rate analysis.",
    details: [
      "Bill of quantities (BOQ)",
      "Quantity takeoff from drawings",
      "Rate analysis & cost estimation",
      "Tender documentation",
      "Variation & final account",
    ],
    software: ["Excel", "AutoCAD", "Revit"],
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    id: "construction-planning",
    title: "Construction Planning",
    icon: "ClipboardList",
    description: "Site planning, scheduling, documentation and coordination.",
    details: [
      "Construction sequence planning",
      "Bar chart & network scheduling",
      "Site coordination drawings",
      "Method statements",
      "Progress monitoring",
    ],
    software: ["Primavera P6", "MS Project", "Excel"],
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    id: "3d-visualization",
    title: "3D Visualization",
    icon: "Monitor",
    description: "Realistic architectural visualization and presentation-ready models.",
    details: [
      "Exterior & interior renders",
      "Walkthrough animations",
      "Material & lighting studies",
      "Presentation boards",
      "Client presentation models",
    ],
    software: ["Lumion", "SketchUp", "Revit", "AutoCAD"],
    color: "from-pink-500/20 to-rose-500/20",
  },
];

// ─── Skills / Software ────────────────────────────────────────────────────────
export const skills = [
  {
    name: "AutoCAD",
    level: 95,
    category: "Drafting",
    tags: ["2D Drafting", "Detailing", "Layout"],
    icon: "📐",
  },
  {
    name: "Revit",
    level: 90,
    category: "BIM",
    tags: ["BIM Modeling", "Documentation", "Coordination"],
    icon: "🏗️",
  },
  {
    name: "STAAD.Pro",
    level: 85,
    category: "Structural",
    tags: ["Steel Design", "Load Analysis", "Reports"],
    icon: "🔩",
  },
  {
    name: "ETABS",
    level: 88,
    category: "Structural",
    tags: ["RCC Design", "Seismic Analysis", "Frame Design"],
    icon: "🏢",
  },
  {
    name: "SAFE",
    level: 82,
    category: "Structural",
    tags: ["Slab Design", "Foundation", "Raft Design"],
    icon: "⚙️",
  },
  {
    name: "Navisworks",
    level: 80,
    category: "BIM",
    tags: ["Clash Detection", "4D Simulation", "Review"],
    icon: "🔍",
  },
  {
    name: "Civil 3D",
    level: 75,
    category: "Civil",
    tags: ["Road Design", "Grading", "Earthworks"],
    icon: "🛣️",
  },
  {
    name: "Primavera P6",
    level: 78,
    category: "Planning",
    tags: ["Scheduling", "Resource", "Progress"],
    icon: "📅",
  },
  {
    name: "MS Project",
    level: 82,
    category: "Planning",
    tags: ["Planning", "Gantt Chart", "Reporting"],
    icon: "📊",
  },
  {
    name: "Excel",
    level: 92,
    category: "Documentation",
    tags: ["BOQ", "Rate Analysis", "Calculation"],
    icon: "📋",
  },
  {
    name: "SketchUp",
    level: 80,
    category: "3D",
    tags: ["Concept Design", "3D Modeling", "Rendering"],
    icon: "🎨",
  },
  {
    name: "Lumion",
    level: 78,
    category: "Visualization",
    tags: ["Rendering", "Animation", "Presentation"],
    icon: "✨",
  },
];

// ─── House Plans ─────────────────────────────────────────────────────────────
export const housePlans = [
  {
    id: "1bhk",
    type: "1BHK",
    title: "1BHK Compact Home",
    area: "550 sq.ft",
    beds: 1,
    baths: 1,
    rooms: ["Bedroom", "Bathroom", "Living Room", "Kitchen", "Balcony"],
    description:
      "Smart compact planning focused on natural light, ventilation and efficient use of available space. Ideal for urban living.",
    image: "/images/08-house-planning.jpg.png",
  },
  {
    id: "2bhk",
    type: "2BHK",
    title: "2BHK Modern House",
    area: "950 sq.ft",
    beds: 2,
    baths: 2,
    rooms: ["2 Bedrooms", "2 Bathrooms", "Living Room", "Kitchen", "Dining", "Parking", "Balcony"],
    description:
      "Smart planning focused on natural light, ventilation, circulation and efficient use of available space.",
    image: "/images/01-home-hero.jpg.png",
  },
  {
    id: "3bhk",
    type: "3BHK",
    title: "3BHK Family Home",
    area: "1,450 sq.ft",
    beds: 3,
    baths: 3,
    rooms: ["3 Bedrooms", "3 Bathrooms", "Living Room", "Kitchen", "Dining", "Study", "2 Balconies", "Parking"],
    description:
      "Spacious family layout with separate study zone, generous storage and connected living-dining spaces.",
    image: "/images/04-projects.jpg.png",
  },
  {
    id: "duplex",
    type: "DUPLEX",
    title: "Duplex Premium",
    area: "2,200 sq.ft",
    beds: 4,
    baths: 4,
    rooms: ["4 Bedrooms", "4 Bathrooms", "Double Height Living", "Kitchen", "Dining", "Home Office", "Terrace", "2 Parking"],
    description:
      "Two-level duplex with dramatic double-height living room, private upper-floor master suite and rooftop terrace.",
    image: "/images/02-about-site.jpg.png",
  },
  {
    id: "villa",
    type: "VILLA",
    title: "Luxury Villa",
    area: "4,500 sq.ft",
    beds: 5,
    baths: 6,
    rooms: ["5 Bedrooms", "6 Bathrooms", "Grand Living", "Modular Kitchen", "Home Theatre", "Pool Deck", "Garden", "3 Parking"],
    description:
      "Premium villa with grand proportions, indoor-outdoor connection, private pool deck and fully landscaped gardens.",
    image: "/images/05-projectdetail.jpg.png",
  },
];

// ─── BIM Workflow ─────────────────────────────────────────────────────────────
export const bimWorkflow = [
  { step: "01", title: "MODEL", subtitle: "Revit / BIM", icon: "Box" },
  { step: "02", title: "COORDINATE", subtitle: "Architecture + Structure + MEP", icon: "GitMerge" },
  { step: "03", title: "CLASH DETECTION", subtitle: "Navisworks", icon: "AlertTriangle" },
  { step: "04", title: "DOCUMENT", subtitle: "Drawings + Schedules", icon: "FileText" },
  { step: "05", title: "DELIVER", subtitle: "Construction Information", icon: "CheckCircle" },
];

// ─── AI Suggested Questions ───────────────────────────────────────────────────
export const aiSuggestions = [
  "Explain this BIM model",
  "What is the difference between RCC and steel structures?",
  "Explain this floor plan",
  "Suggest a 2BHK layout",
  "What information is required for structural design?",
  "Explain this project to a client",
  "What is clash detection in BIM?",
  "How do you calculate structural loads?",
];

// ─── Stats ────────────────────────────────────────────────────────────────────
export const stats = [
  { value: "5+", label: "Years Experience", icon: "Award" },
  { value: "20+", label: "Projects Completed", icon: "FolderOpen" },
  { value: "BIM", label: "& 3D Modeling", icon: "Layers" },
  { value: "AI", label: "Assisted Engineering", icon: "Cpu" },
];
