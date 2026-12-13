export interface PartCategory {
  id: string;
  index: string;
  title: string;
  group: 'mechanical' | 'electrical-ac' | 'body-multi';
  shortSummary: string;
  commonParts: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  darkAccent?: boolean;
}

export const BUSINESS_INFO = {
  name: 'RS CAR PARTS',
  tagline: 'Original Car Parts Specialist',
  address: 'PS Jain Motor Market, Kashmere Gate, Delhi 110006',
  shortLocation: 'Kashmere Gate, Delhi 110006',
  phoneDisplay: '+91 96255 54124',
  phoneHref: 'tel:+919625554124',
  whatsappNumber: '919625554124',
  businessType: 'Original Automotive Spare Parts',
  deliveryScope: 'Counter pickup in Delhi & pan-India dispatch enquiries',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_oem_parts_1797185616946.jpg',
  alt: 'Original OEM automotive spare parts including a machined timing gear, ventilated brake rotor, aluminum engine mount, and precision sensor',
};

export const PART_CATEGORIES: PartCategory[] = [
  {
    id: 'engine-mechanical',
    index: '01',
    title: 'Engine & Mechanical',
    group: 'mechanical',
    shortSummary:
      'Engine components, mounts, timing parts, pulleys, and heavy-duty mechanical spares matched to your engine code.',
    commonParts: [
      'Timing Belt & Chain Kit',
      'Engine Mount Assembly',
      'Oil Pump & Gaskets',
      'Clutch Plate & Release Bearing',
      'Belt Tensioner & Pulleys',
    ],
    image: '/src/assets/images/category_engine_parts_1797185619587.jpg',
    imageAlt: 'Machined steel timing pulley, aluminum engine mount, and mechanical belt tensioner',
    featured: true,
  },
  {
    id: 'brake-steering',
    index: '02',
    title: 'Brake & Steering',
    group: 'mechanical',
    shortSummary:
      'Precision braking hardware and steering-related spare parts for reliable stopping power and road control.',
    commonParts: [
      'Front & Rear Brake Pads',
      'Ventilated Brake Disc Rotors',
      'Steering Rack & Column Parts',
      'Tie-Rod Ends & Ball Joints',
      'Brake Caliper & Master Cylinder',
    ],
    image: '/src/assets/images/category_brake_steering_1797185620084.jpg',
    imageAlt: 'Ventilated automotive brake rotor disc, brake pads, and steel tie-rod end assembly',
    featured: true,
  },
  {
    id: 'ac-cooling',
    index: '03',
    title: 'AC & Cooling',
    group: 'electrical-ac',
    shortSummary:
      'Air-conditioning control panels, compressor assemblies, temperature sensors, and radiator cooling parts.',
    commonParts: [
      'AC Compressor & Clutch Pulley',
      'AC Control Panel & Switches',
      'Condenser & Cooling Coil',
      'Radiator Fan Motor',
      'Coolant & Cabin Temp Sensors',
    ],
    image: '/src/assets/images/category_ac_electrical_1797185620495.jpg',
    imageAlt: 'Automotive AC compressor pulley assembly, brass temperature sensor, ignition coil, and relay',
    featured: true,
  },
  {
    id: 'electrical-parts',
    index: '04',
    title: 'Electrical Parts',
    group: 'electrical-ac',
    shortSummary:
      'OEM sensors, starter motors, ignition coils, switches, relays, and vehicle electrical control modules.',
    commonParts: [
      'ABS & Oxygen Sensors',
      'Ignition Coils & Spark Modules',
      'Starter Motor & Alternator',
      'Power Window & Combination Switches',
      'Relays & Wiring Connectors',
    ],
  },
  {
    id: 'body-exterior',
    index: '05',
    title: 'Body & Exterior',
    group: 'body-multi',
    shortSummary:
      'Original body panels, headlamps, tail lamps, side mirrors, grille trims, covers, and exterior fittings.',
    commonParts: [
      'Headlamp & Tail Lamp Assemblies',
      'Side View Mirrors (ORVM)',
      'Front Grille & Bumper Brackets',
      'Door Handles & Moulding Trims',
      'Fender Liners & Engine Under-Covers',
    ],
  },
  {
    id: 'multi-brand',
    index: '06',
    title: 'Multi-Brand Enquiries',
    group: 'body-multi',
    shortSummary:
      'Looking for a specific or hard-to-find replacement? Share your vehicle make, model, year, and OEM part number to confirm stock.',
    commonParts: [
      'Part Number Cross-Check',
      'VIN / Chassis Identification',
      'Workshop & Fleet Bulk Lists',
      'Outstation Courier Dispatch',
    ],
    darkAccent: true,
  },
];

export const CAR_MAKES = [
  'Maruti Suzuki',
  'Hyundai',
  'Tata Motors',
  'Mahindra',
  'Honda',
  'Toyota',
  'Kia',
  'Volkswagen',
  'Skoda',
  'Renault',
  'Nissan',
  'Ford',
  'MG Motor',
  'Mercedes-Benz',
  'BMW',
  'Audi',
  'Other',
] as const;

export const FUEL_TYPES = ['Petrol', 'Diesel', 'CNG', 'Hybrid / EV'] as const;

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Share Part Number or Vehicle Details',
    detail:
      'Send your OEM part number, or share your car make, model, manufacturing year, and fuel type.',
  },
  {
    step: '02',
    title: 'Direct Price & Availability Check',
    detail:
      'Our Kashmere Gate counter verifies part compatibility and confirms genuine stock and pricing directly on WhatsApp or call.',
  },
  {
    step: '03',
    title: 'Counter Pickup or Pan-India Dispatch',
    detail:
      'Collect from PS Jain Motor Market, Kashmere Gate, Delhi, or enquire for safe packing and dispatch anywhere across India.',
  },
] as const;
