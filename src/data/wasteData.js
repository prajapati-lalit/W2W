// Waste data: pricing, reuse ideas, and recycler directory

export const WASTE_CATEGORIES = {
  plastic: {
    label: 'Plastic',
    emoji: '🧴',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
    recyclable: true,
    hazardous: false,
  },
  metal: {
    label: 'Metal',
    emoji: '🔩',
    color: '#94a3b8',
    gradient: 'linear-gradient(135deg, #64748b, #94a3b8)',
    recyclable: true,
    hazardous: false,
  },
  paper: {
    label: 'Paper',
    emoji: '📄',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #d97706, #fbbf24)',
    recyclable: true,
    hazardous: false,
  },
  glass: {
    label: 'Glass',
    emoji: '🫙',
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #0891b2, #22d3ee)',
    recyclable: true,
    hazardous: false,
  },
  ewaste: {
    label: 'E-Waste',
    emoji: '💻',
    color: '#ef4444',
    gradient: 'linear-gradient(135deg, #dc2626, #f87171)',
    recyclable: true,
    hazardous: true,
  },
  organic: {
    label: 'Organic',
    emoji: '🍌',
    color: '#22c55e',
    gradient: 'linear-gradient(135deg, #16a34a, #4ade80)',
    recyclable: false,
    hazardous: false,
  },
  textile: {
    label: 'Textile',
    emoji: '👕',
    color: '#a855f7',
    gradient: 'linear-gradient(135deg, #9333ea, #c084fc)',
    recyclable: true,
    hazardous: false,
  },
};

export const PRICING = {
  plastic: { min: 8, max: 15, unit: 'kg', trend: 'stable' },
  metal: { min: 25, max: 80, unit: 'kg', trend: 'up' },
  paper: { min: 10, max: 18, unit: 'kg', trend: 'down' },
  glass: { min: 3, max: 8, unit: 'kg', trend: 'stable' },
  ewaste: { min: 50, max: 500, unit: 'piece', trend: 'up' },
  organic: { min: 2, max: 5, unit: 'kg', trend: 'stable' },
  textile: { min: 15, max: 40, unit: 'kg', trend: 'up' },
};

export const REUSE_IDEAS = {
  plastic: [
    { title: 'Vertical Herb Garden', description: 'Cut bottles in half, fill with soil, and grow herbs like basil and mint. Stack vertically on a wall.', difficulty: 'Easy', icon: '🌿' },
    { title: 'Organizer Containers', description: 'Clean and decorate containers to store stationery, screws, or kitchen spices.', difficulty: 'Easy', icon: '📦' },
    { title: 'Bird Feeder', description: 'Cut windows in a large bottle, fill with seeds, and hang in your garden for birds.', difficulty: 'Medium', icon: '🐦' },
  ],
  metal: [
    { title: 'Industrial Candle Holders', description: 'Clean tin cans, punch decorative patterns with nails, and use as ambient candle holders.', difficulty: 'Easy', icon: '🕯️' },
    { title: 'Kitchen Utensil Rack', description: 'Weld or mount old metal pieces to create a rustic wall-mounted utensil rack.', difficulty: 'Medium', icon: '🔧' },
    { title: 'Wind Chimes', description: 'String together small metal pieces and hang them as decorative wind chimes.', difficulty: 'Easy', icon: '🎐' },
  ],
  paper: [
    { title: 'Paper Mâché Bowls', description: 'Shred paper, mix with glue, and mold into decorative bowls and trays.', difficulty: 'Medium', icon: '🥣' },
    { title: 'Seed Starter Pots', description: 'Roll newspaper into small pots, fill with soil, and use to start seedlings.', difficulty: 'Easy', icon: '🌱' },
    { title: 'Gift Wrapping & Bags', description: 'Reuse old newspapers and magazines as unique, eco-friendly gift wrapping.', difficulty: 'Easy', icon: '🎁' },
  ],
  glass: [
    { title: 'Decorative Vases', description: 'Clean glass bottles, paint or wrap with twine, and use as elegant vases.', difficulty: 'Easy', icon: '🏺' },
    { title: 'Storage Jars', description: 'Remove labels, sterilize, and use glass jars for pantry storage or spice organization.', difficulty: 'Easy', icon: '🫙' },
    { title: 'Terrariums', description: 'Create mini ecosystems inside large glass jars with soil, moss, and small plants.', difficulty: 'Medium', icon: '🌿' },
  ],
  ewaste: [
    { title: 'Art & Sculpture', description: 'Use old circuit boards, chips, and wires to create unique tech-inspired wall art.', difficulty: 'Medium', icon: '🎨' },
    { title: 'Donate for Parts', description: 'Working components like RAM, fans, or screens can be donated to repair shops or schools.', difficulty: 'Easy', icon: '🎓' },
    { title: 'Key Holders', description: 'Mount old keyboard keys on a board to spell words — use hooks for a creative key holder.', difficulty: 'Easy', icon: '🔑' },
  ],
  organic: [
    { title: 'Compost Bin', description: 'Start a backyard or balcony compost bin. Mix green and brown waste for nutrient-rich soil.', difficulty: 'Easy', icon: '🪱' },
    { title: 'Natural Dye', description: 'Use onion skins, turmeric, or beet scraps to dye fabrics naturally.', difficulty: 'Medium', icon: '🎨' },
    { title: 'Banana Peel Fertilizer', description: 'Soak banana peels in water for 48 hours. Use the liquid to fertilize houseplants.', difficulty: 'Easy', icon: '🌻' },
  ],
  textile: [
    { title: 'Tote Bags', description: 'Sew old t-shirts into reusable shopping bags. No sewing machine needed — just cut and tie!', difficulty: 'Easy', icon: '👜' },
    { title: 'Patchwork Cushions', description: 'Cut old clothes into squares and sew them into colorful patchwork cushion covers.', difficulty: 'Medium', icon: '🛋️' },
    { title: 'Cleaning Rags', description: 'Cut worn-out clothes into squares for use as reusable cleaning cloths.', difficulty: 'Easy', icon: '🧹' },
  ],
};

export const RECYCLERS = [
  { id: 1, name: 'GreenCycle Industries', distance: 1.2, rating: 4.5, phone: '+91 98765 43210', materials: ['plastic', 'metal', 'glass'], address: 'Sector 22, Gurugram', lat: 28.4595, lng: 77.0266 },
  { id: 2, name: 'EcoSmart Recyclers', distance: 2.8, rating: 4.8, phone: '+91 98765 43211', materials: ['ewaste', 'metal'], address: 'Nehru Place, New Delhi', lat: 28.5494, lng: 77.2537 },
  { id: 3, name: 'PaperMill Co-op', distance: 3.5, rating: 4.2, phone: '+91 98765 43212', materials: ['paper', 'textile'], address: 'Karol Bagh, New Delhi', lat: 28.6519, lng: 77.1907 },
  { id: 4, name: 'Kabadiwala Connect', distance: 0.8, rating: 4.6, phone: '+91 98765 43213', materials: ['plastic', 'metal', 'paper', 'glass'], address: 'Lajpat Nagar, New Delhi', lat: 28.5700, lng: 77.2400 },
  { id: 5, name: 'TechReclaim Hub', distance: 4.1, rating: 4.9, phone: '+91 98765 43214', materials: ['ewaste'], address: 'Connaught Place, New Delhi', lat: 28.6315, lng: 77.2167 },
  { id: 6, name: 'FabReuse Artisans', distance: 5.3, rating: 4.3, phone: '+91 98765 43215', materials: ['textile', 'paper'], address: 'Janpath, New Delhi', lat: 28.6249, lng: 77.2195 },
  { id: 7, name: 'BioCompost Solutions', distance: 2.1, rating: 4.7, phone: '+91 98765 43216', materials: ['organic'], address: 'Dwarka Sector 12, New Delhi', lat: 28.5921, lng: 77.0413 },
  { id: 8, name: 'MetalWorks Scrap Yard', distance: 6.0, rating: 4.1, phone: '+91 98765 43217', materials: ['metal', 'glass'], address: 'Mayapuri Industrial Area, New Delhi', lat: 28.6380, lng: 77.1284 },
];

export const BADGES = [
  { id: 'first_upload', name: 'First Upload', emoji: '🌱', description: 'Upload your first waste item', requirement: 'Upload 1 item', scoreNeeded: 0, uploadsNeeded: 1 },
  { id: 'recycler', name: 'Recycler', emoji: '♻️', description: 'Classify 3 waste items', requirement: 'Upload 3 items', scoreNeeded: 0, uploadsNeeded: 3 },
  { id: 'eco_hero', name: 'Eco Hero', emoji: '🏆', description: 'Reach 100 Green Score', requirement: '100 Green Score', scoreNeeded: 100, uploadsNeeded: 0 },
  { id: 'idea_generator', name: 'Idea Generator', emoji: '💡', description: 'View reuse ideas 5 times', requirement: 'View 5 results', scoreNeeded: 0, uploadsNeeded: 5 },
  { id: 'earth_guardian', name: 'Earth Guardian', emoji: '🌍', description: 'Classify all 7 waste types', requirement: 'All categories', scoreNeeded: 0, uploadsNeeded: 0, allCategories: true },
  { id: 'waste_master', name: 'Waste Master', emoji: '⭐', description: 'Reach 500 Green Score', requirement: '500 Green Score', scoreNeeded: 500, uploadsNeeded: 0 },
];

export const LEVELS = [
  { name: 'Beginner', minScore: 0, maxScore: 49 },
  { name: 'Eco Learner', minScore: 50, maxScore: 99 },
  { name: 'Green Advocate', minScore: 100, maxScore: 199 },
  { name: 'Eco Warrior', minScore: 200, maxScore: 349 },
  { name: 'Sustainability Champion', minScore: 350, maxScore: 499 },
  { name: 'Planet Savior', minScore: 500, maxScore: Infinity },
];

// ImageNet label → waste category mapping keywords
export const LABEL_MAPPINGS = {
  plastic: ['bottle', 'plastic', 'water bottle', 'pop bottle', 'container', 'bucket', 'pail', 'packet', 'wrapper', 'jug', 'soap dispenser', 'shaker', 'measuring cup'],
  metal: ['can', 'tin', 'metal', 'aluminum', 'iron', 'steel', 'nail', 'screw', 'chain', 'safety pin', 'thimble', 'wrench', 'hammer', 'screwdriver', 'plunger', 'hatchet', 'cleaver', 'corkscrew'],
  paper: ['paper', 'cardboard', 'book', 'newspaper', 'envelope', 'notebook', 'carton', 'comic book', 'menu', 'packet', 'tissue', 'toilet tissue'],
  glass: ['glass', 'jar', 'wine bottle', 'beer bottle', 'goblet', 'vase', 'beaker', 'cup', 'mug', 'pitcher', 'bowl'],
  ewaste: ['computer', 'laptop', 'keyboard', 'mouse', 'monitor', 'screen', 'phone', 'cellular', 'mobile', 'circuit', 'printer', 'modem', 'router', 'hard disc', 'ipod', 'remote control', 'joystick', 'desktop computer', 'notebook computer', 'hand-held computer', 'television'],
  organic: ['banana', 'apple', 'orange', 'food', 'fruit', 'vegetable', 'pizza', 'mushroom', 'corn', 'broccoli', 'cauliflower', 'cucumber', 'lemon', 'pineapple', 'strawberry', 'fig', 'pomegranate', 'jackfruit', 'bread', 'meat', 'bagel', 'pretzel', 'dough', 'egg'],
  textile: ['shirt', 'jersey', 'jacket', 'coat', 'suit', 'jean', 'sock', 'stocking', 'shoe', 'running shoe', 'sandal', 'boot', 'sewing machine', 'velvet', 'wool', 'kimono', 'abaya', 'sweatshirt', 'trench coat', 'lab coat', 'bikini', 'swimsuit', 'pajama', 'diaper', 'brassiere', 'cloak', 'poncho', 'miniskirt', 'hoopskirt'],
};
