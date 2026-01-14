export interface Product {
  id: string
  name: string
  genericName: string
  description: string
  price: number
  originalPrice?: number
  category: string
  subcategory: string
  manufacturer: string
  dosageForm: string
  strength: string
  packSize: string
  prescriptionRequired: boolean
  inStock: boolean
  stockQuantity: number
  images: string[]
  rating: number
  reviewCount: number
  tags: string[]
  expiryDate: string
  directions: string
  sideEffects: string[]
  warnings: string[]
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  description: string
  productCount: number
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Pain Relief",
    slug: "pain-relief",
    icon: "💊",
    description: "Pain relievers and anti-inflammatory medicines",
    productCount: 45,
  },
  {
    id: "2",
    name: "Cold & Flu",
    slug: "cold-flu",
    icon: "🤧",
    description: "Cold, cough, and flu remedies",
    productCount: 38,
  },
  {
    id: "3",
    name: "Digestive Health",
    slug: "digestive-health",
    icon: "🫁",
    description: "Antacids, laxatives, and digestive aids",
    productCount: 32,
  },
  {
    id: "4",
    name: "Vitamins & Supplements",
    slug: "vitamins-supplements",
    icon: "💪",
    description: "Daily vitamins, minerals, and supplements",
    productCount: 56,
  },
  {
    id: "5",
    name: "Diabetes Care",
    slug: "diabetes-care",
    icon: "🩸",
    description: "Diabetes management products",
    productCount: 28,
  },
  {
    id: "6",
    name: "Heart Health",
    slug: "heart-health",
    icon: "❤️",
    description: "Cardiovascular health products",
    productCount: 24,
  },
  {
    id: "7",
    name: "Skin Care",
    slug: "skin-care",
    icon: "✨",
    description: "Dermatological and skin care products",
    productCount: 42,
  },
  {
    id: "8",
    name: "First Aid",
    slug: "first-aid",
    icon: "🩹",
    description: "First aid supplies and wound care",
    productCount: 35,
  },
]

export const products: Product[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    genericName: "Acetaminophen",
    description:
      "Effective pain reliever and fever reducer. Suitable for headaches, muscle aches, arthritis, backache, toothaches, colds, and fevers.",
    price: 4.99,
    originalPrice: 6.99,
    category: "Pain Relief",
    subcategory: "Analgesics",
    manufacturer: "HealthCare Pharma",
    dosageForm: "Tablet",
    strength: "500mg",
    packSize: "20 tablets",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 150,
    images: ["/paracetamol-medicine-box-white-packaging.jpg"],
    rating: 4.8,
    reviewCount: 234,
    tags: ["bestseller", "pain relief", "fever"],
    expiryDate: "2026-12-31",
    directions: "Take 1-2 tablets every 4-6 hours as needed. Do not exceed 8 tablets in 24 hours.",
    sideEffects: ["Rare allergic reactions", "Nausea in some cases"],
    warnings: ["Do not exceed recommended dose", "Consult doctor if symptoms persist"],
  },
  {
    id: "2",
    name: "Vitamin D3 1000IU",
    genericName: "Cholecalciferol",
    description:
      "Essential vitamin for bone health, immune function, and overall well-being. Supports calcium absorption.",
    price: 12.99,
    category: "Vitamins & Supplements",
    subcategory: "Vitamins",
    manufacturer: "NutriLife Labs",
    dosageForm: "Softgel",
    strength: "1000IU",
    packSize: "60 softgels",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 200,
    images: ["/vitamin-d3-supplement-bottle-orange-capsules.jpg"],
    rating: 4.9,
    reviewCount: 456,
    tags: ["immunity", "bone health", "bestseller"],
    expiryDate: "2027-06-30",
    directions: "Take 1 softgel daily with food.",
    sideEffects: ["Generally well tolerated"],
    warnings: ["Do not exceed recommended dose", "Consult doctor if pregnant"],
  },
  {
    id: "3",
    name: "Omeprazole 20mg",
    genericName: "Omeprazole",
    description:
      "Proton pump inhibitor for treating heartburn, acid reflux, and stomach ulcers. Reduces stomach acid production.",
    price: 15.99,
    originalPrice: 19.99,
    category: "Digestive Health",
    subcategory: "Antacids",
    manufacturer: "GastroMed Inc",
    dosageForm: "Capsule",
    strength: "20mg",
    packSize: "14 capsules",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 85,
    images: ["/omeprazole-capsules-purple-box.jpg"],
    rating: 4.7,
    reviewCount: 189,
    tags: ["acid reflux", "heartburn"],
    expiryDate: "2026-09-30",
    directions: "Take 1 capsule daily before breakfast for 14 days.",
    sideEffects: ["Headache", "Nausea", "Diarrhea"],
    warnings: ["Not for long-term use without medical supervision"],
  },
  {
    id: "4",
    name: "Cetirizine 10mg",
    genericName: "Cetirizine Hydrochloride",
    description: "Non-drowsy antihistamine for allergy relief. Treats sneezing, runny nose, itchy eyes, and hives.",
    price: 8.49,
    category: "Cold & Flu",
    subcategory: "Antihistamines",
    manufacturer: "AllergyFree Pharma",
    dosageForm: "Tablet",
    strength: "10mg",
    packSize: "30 tablets",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 120,
    images: ["/cetirizine-allergy-medicine-box-blue.jpg"],
    rating: 4.6,
    reviewCount: 312,
    tags: ["allergy", "antihistamine"],
    expiryDate: "2026-08-31",
    directions: "Take 1 tablet once daily.",
    sideEffects: ["Drowsiness", "Dry mouth", "Fatigue"],
    warnings: ["May cause drowsiness in some individuals"],
  },
  {
    id: "5",
    name: "Metformin 500mg",
    genericName: "Metformin Hydrochloride",
    description: "First-line medication for type 2 diabetes. Helps control blood sugar levels.",
    price: 9.99,
    category: "Diabetes Care",
    subcategory: "Oral Antidiabetics",
    manufacturer: "DiabeteCare Labs",
    dosageForm: "Tablet",
    strength: "500mg",
    packSize: "60 tablets",
    prescriptionRequired: true,
    inStock: true,
    stockQuantity: 75,
    images: ["/metformin-diabetes-medicine-white-tablets.jpg"],
    rating: 4.5,
    reviewCount: 98,
    tags: ["diabetes", "prescription"],
    expiryDate: "2026-11-30",
    directions: "Take as directed by your physician. Usually 1 tablet 2-3 times daily with meals.",
    sideEffects: ["Nausea", "Diarrhea", "Stomach upset"],
    warnings: ["Prescription required", "Monitor kidney function regularly"],
  },
  {
    id: "6",
    name: "Ibuprofen 400mg",
    genericName: "Ibuprofen",
    description:
      "NSAID for pain relief and inflammation. Effective for headaches, dental pain, menstrual cramps, and muscle aches.",
    price: 6.99,
    originalPrice: 8.99,
    category: "Pain Relief",
    subcategory: "NSAIDs",
    manufacturer: "PainAway Pharma",
    dosageForm: "Tablet",
    strength: "400mg",
    packSize: "24 tablets",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 180,
    images: ["/ibuprofen-pain-relief-medicine-orange-box.jpg"],
    rating: 4.7,
    reviewCount: 267,
    tags: ["pain relief", "anti-inflammatory"],
    expiryDate: "2026-10-31",
    directions: "Take 1 tablet every 6-8 hours with food. Do not exceed 3 tablets in 24 hours.",
    sideEffects: ["Stomach upset", "Nausea", "Dizziness"],
    warnings: ["Take with food", "Not suitable for those with stomach ulcers"],
  },
  {
    id: "7",
    name: "Multivitamin Complete",
    genericName: "Multivitamin Complex",
    description: "Comprehensive daily multivitamin with essential vitamins and minerals for overall health support.",
    price: 18.99,
    category: "Vitamins & Supplements",
    subcategory: "Multivitamins",
    manufacturer: "VitaHealth Co",
    dosageForm: "Tablet",
    strength: "Complete Formula",
    packSize: "90 tablets",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 95,
    images: ["/multivitamin-supplement-bottle-green-label.jpg"],
    rating: 4.8,
    reviewCount: 523,
    tags: ["daily health", "bestseller", "immunity"],
    expiryDate: "2027-03-31",
    directions: "Take 1 tablet daily with a meal.",
    sideEffects: ["Mild stomach upset if taken on empty stomach"],
    warnings: ["Do not exceed recommended dose"],
  },
  {
    id: "8",
    name: "Cough Syrup DM",
    genericName: "Dextromethorphan",
    description: "Effective cough suppressant for dry, non-productive coughs. Provides up to 8 hours of relief.",
    price: 11.49,
    category: "Cold & Flu",
    subcategory: "Cough Suppressants",
    manufacturer: "ColdRelief Inc",
    dosageForm: "Syrup",
    strength: "15mg/5ml",
    packSize: "120ml",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 65,
    images: ["/cough-syrup-bottle-red-liquid-medicine.jpg"],
    rating: 4.4,
    reviewCount: 145,
    tags: ["cough", "cold relief"],
    expiryDate: "2026-07-31",
    directions: "Adults: 10ml every 6-8 hours. Children 6-12: 5ml every 6-8 hours.",
    sideEffects: ["Drowsiness", "Dizziness", "Nausea"],
    warnings: ["Do not use with MAO inhibitors", "Not for children under 6"],
  },
  {
    id: "9",
    name: "Aspirin 75mg",
    genericName: "Acetylsalicylic Acid",
    description: "Low-dose aspirin for cardiovascular protection. Helps prevent heart attacks and strokes.",
    price: 5.99,
    category: "Heart Health",
    subcategory: "Blood Thinners",
    manufacturer: "CardioSafe Labs",
    dosageForm: "Enteric Coated Tablet",
    strength: "75mg",
    packSize: "100 tablets",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 140,
    images: ["/aspirin-heart-health-medicine-red-box.jpg"],
    rating: 4.6,
    reviewCount: 178,
    tags: ["heart health", "blood thinner"],
    expiryDate: "2027-01-31",
    directions: "Take 1 tablet daily with food.",
    sideEffects: ["Stomach irritation", "Bleeding risk"],
    warnings: ["Consult doctor before use", "Not for children under 16"],
  },
  {
    id: "10",
    name: "Hydrocortisone Cream 1%",
    genericName: "Hydrocortisone",
    description: "Topical corticosteroid for relief of skin irritation, itching, and rashes. Fast-acting formula.",
    price: 7.99,
    category: "Skin Care",
    subcategory: "Topical Steroids",
    manufacturer: "DermaCare Pharma",
    dosageForm: "Cream",
    strength: "1%",
    packSize: "30g tube",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 90,
    images: ["/hydrocortisone-cream-tube-white-packaging.jpg"],
    rating: 4.5,
    reviewCount: 203,
    tags: ["skin care", "anti-itch"],
    expiryDate: "2026-05-31",
    directions: "Apply a thin layer to affected area 1-2 times daily.",
    sideEffects: ["Skin thinning with prolonged use", "Burning sensation"],
    warnings: ["Do not use on face for extended periods", "Avoid open wounds"],
  },
  {
    id: "11",
    name: "First Aid Kit Essential",
    genericName: "First Aid Supplies",
    description:
      "Comprehensive first aid kit with bandages, antiseptic wipes, gauze, tape, and essential supplies for emergency care.",
    price: 24.99,
    originalPrice: 29.99,
    category: "First Aid",
    subcategory: "Kits",
    manufacturer: "SafetyFirst Medical",
    dosageForm: "Kit",
    strength: "N/A",
    packSize: "50 pieces",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 45,
    images: ["/first-aid-kit-red-cross-medical-supplies.jpg"],
    rating: 4.9,
    reviewCount: 89,
    tags: ["first aid", "emergency", "bestseller"],
    expiryDate: "2028-12-31",
    directions: "Use supplies as needed for minor injuries and emergencies.",
    sideEffects: [],
    warnings: ["For external use only", "Seek medical help for serious injuries"],
  },
  {
    id: "12",
    name: "Blood Glucose Monitor",
    genericName: "Glucometer",
    description:
      "Easy-to-use blood glucose monitoring system with digital display. Includes 25 test strips and lancets.",
    price: 29.99,
    category: "Diabetes Care",
    subcategory: "Monitoring Devices",
    manufacturer: "DiabeteCare Labs",
    dosageForm: "Device",
    strength: "N/A",
    packSize: "1 device + 25 strips",
    prescriptionRequired: false,
    inStock: true,
    stockQuantity: 35,
    images: ["/blood-glucose-monitor-digital-device-medical.jpg"],
    rating: 4.7,
    reviewCount: 156,
    tags: ["diabetes", "monitoring"],
    expiryDate: "2029-12-31",
    directions: "Follow instructions in user manual. Calibrate before first use.",
    sideEffects: [],
    warnings: ["For self-monitoring only", "Consult doctor for treatment decisions"],
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category.toLowerCase().replace(/\s+/g, "-") === category.toLowerCase())
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.genericName.toLowerCase().includes(lowercaseQuery) ||
      p.category.toLowerCase().includes(lowercaseQuery) ||
      p.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)),
  )
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.tags.includes("bestseller")).slice(0, 4)
}
