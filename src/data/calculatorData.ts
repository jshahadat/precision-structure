// ============================================================
// INTERIOR COST CALCULATOR DATA
// Edit prices here to update across the entire calculator
// ============================================================

export type BudgetLevel = 'economy' | 'premium' | 'luxury';
export type RoomType = 'living' | 'bedroom' | 'kitchen' | 'bathroom' | 'office' | 'dining';

export interface Material {
  name: string;
  brand: string;
  unit: 'sqft' | 'pcs' | 'set' | 'rft';
  unitLabel: string;
  /** qty multiplier: amount per sqft of room area */
  qtyFactor: number;
  /** fixed qty (overrides qtyFactor when set) */
  fixedQty?: number;
  price: Record<BudgetLevel, number>; // price per unit in BDT
}

export interface RoomMaterials {
  label: string;
  materials: Material[];
}

export const ROOM_MATERIALS: Record<RoomType, RoomMaterials> = {
  living: {
    label: 'Living Room',
    materials: [
      {
        name: 'Vitrified Tiles',
        brand: 'Kajaria',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 80, premium: 145, luxury: 280 },
      },
      {
        name: 'Texture Paint',
        brand: 'Asian Paints',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 2.5,
        price: { economy: 25, premium: 42, luxury: 75 },
      },
      {
        name: 'Designer Ceiling',
        brand: 'Saint-Gobain',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 95, premium: 185, luxury: 320 },
      },
      {
        name: 'LED Lighting',
        brand: 'Philips Hue',
        unit: 'pcs', unitLabel: 'pcs',
        qtyFactor: 0,
        fixedQty: 9,
        price: { economy: 800, premium: 2200, luxury: 5500 },
      },
      {
        name: 'Premium Sofa',
        brand: 'Otobi',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 45000, premium: 95000, luxury: 250000 },
      },
      {
        name: 'Wall Panelling',
        brand: 'Greenply',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 0.4,
        price: { economy: 120, premium: 220, luxury: 480 },
      },
    ],
  },
  bedroom: {
    label: 'Bedroom',
    materials: [
      {
        name: 'Laminate Flooring',
        brand: 'Pergo',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 65, premium: 135, luxury: 260 },
      },
      {
        name: 'Wall Paint',
        brand: 'Berger',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 2.5,
        price: { economy: 18, premium: 35, luxury: 60 },
      },
      {
        name: 'False Ceiling',
        brand: 'Saint-Gobain',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 75, premium: 150, luxury: 280 },
      },
      {
        name: 'Wardrobe',
        brand: 'Hatil',
        unit: 'rft', unitLabel: 'rft',
        qtyFactor: 0,
        fixedQty: 8,
        price: { economy: 4500, premium: 9000, luxury: 22000 },
      },
      {
        name: 'Bed (King)',
        brand: 'Otobi',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 30000, premium: 75000, luxury: 200000 },
      },
      {
        name: 'AC Point & Fixtures',
        brand: 'General',
        unit: 'pcs', unitLabel: 'pcs',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 3500, premium: 8000, luxury: 18000 },
      },
    ],
  },
  kitchen: {
    label: 'Kitchen',
    materials: [
      {
        name: 'Anti-skid Tiles',
        brand: 'Johnson',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 70, premium: 140, luxury: 260 },
      },
      {
        name: 'Wall Tiles',
        brand: 'Somany',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1.5,
        price: { economy: 60, premium: 120, luxury: 220 },
      },
      {
        name: 'Modular Cabinets',
        brand: 'Sleek',
        unit: 'rft', unitLabel: 'rft',
        qtyFactor: 0,
        fixedQty: 12,
        price: { economy: 3500, premium: 7500, luxury: 18000 },
      },
      {
        name: 'Granite Counter',
        brand: 'Black Galaxy',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 0,
        fixedQty: 20,
        price: { economy: 180, premium: 380, luxury: 900 },
      },
      {
        name: 'Sink & Faucet',
        brand: 'Grohe',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 8000, premium: 22000, luxury: 65000 },
      },
      {
        name: 'Chimney & Hob',
        brand: 'Faber',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 12000, premium: 35000, luxury: 90000 },
      },
    ],
  },
  bathroom: {
    label: 'Bathroom',
    materials: [
      {
        name: 'Floor Tiles',
        brand: 'RAK Ceramics',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 90, premium: 180, luxury: 380 },
      },
      {
        name: 'Wall Tiles',
        brand: 'RAK Ceramics',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 2.5,
        price: { economy: 80, premium: 160, luxury: 320 },
      },
      {
        name: 'Sanitary Ware',
        brand: 'TOTO',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 18000, premium: 55000, luxury: 180000 },
      },
      {
        name: 'Shower System',
        brand: 'Hansgrohe',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 6000, premium: 20000, luxury: 75000 },
      },
      {
        name: 'Vanity Mirror',
        brand: 'Custom',
        unit: 'pcs', unitLabel: 'pcs',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 5000, premium: 14000, luxury: 40000 },
      },
    ],
  },
  office: {
    label: 'Office / Study',
    materials: [
      {
        name: 'Engineered Wood Floor',
        brand: 'Quick-Step',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 75, premium: 155, luxury: 300 },
      },
      {
        name: 'Wall Paint',
        brand: 'Asian Paints',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 2.5,
        price: { economy: 20, premium: 40, luxury: 70 },
      },
      {
        name: 'Acoustic Ceiling',
        brand: 'Armstrong',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 80, premium: 160, luxury: 300 },
      },
      {
        name: 'Workstation',
        brand: 'Godrej',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 25000, premium: 65000, luxury: 180000 },
      },
      {
        name: 'Bookshelf / Storage',
        brand: 'Hatil',
        unit: 'rft', unitLabel: 'rft',
        qtyFactor: 0,
        fixedQty: 10,
        price: { economy: 3000, premium: 7000, luxury: 18000 },
      },
      {
        name: 'LED Panel Lights',
        brand: 'Philips',
        unit: 'pcs', unitLabel: 'pcs',
        qtyFactor: 0,
        fixedQty: 6,
        price: { economy: 600, premium: 1800, luxury: 4500 },
      },
    ],
  },
  dining: {
    label: 'Dining Room',
    materials: [
      {
        name: 'Marble / Vitrified Tiles',
        brand: 'Nitco',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 90, premium: 190, luxury: 380 },
      },
      {
        name: 'Wall Treatment',
        brand: 'Asian Paints',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 2.5,
        price: { economy: 22, premium: 45, luxury: 80 },
      },
      {
        name: 'False Ceiling + Cove',
        brand: 'Saint-Gobain',
        unit: 'sqft', unitLabel: 'sqft',
        qtyFactor: 1,
        price: { economy: 100, premium: 200, luxury: 380 },
      },
      {
        name: 'Dining Table Set',
        brand: 'Otobi',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 35000, premium: 85000, luxury: 250000 },
      },
      {
        name: 'Pendant Lighting',
        brand: 'Philips Hue',
        unit: 'pcs', unitLabel: 'pcs',
        qtyFactor: 0,
        fixedQty: 3,
        price: { economy: 2500, premium: 8000, luxury: 25000 },
      },
      {
        name: 'Crockery Cabinet',
        brand: 'Hatil',
        unit: 'set', unitLabel: 'set',
        qtyFactor: 0,
        fixedQty: 1,
        price: { economy: 18000, premium: 45000, luxury: 120000 },
      },
    ],
  },
};

export const ROOM_LABELS: Record<RoomType, string> = {
  living: 'Living Room',
  bedroom: 'Bedroom',
  kitchen: 'Kitchen',
  bathroom: 'Bathroom',
  office: 'Office / Study',
  dining: 'Dining Room',
};

export function calculateMaterials(
  roomType: RoomType,
  sqft: number,
  budget: BudgetLevel
) {
  const room = ROOM_MATERIALS[roomType];
  return room.materials.map((m) => {
    const qty =
      m.fixedQty !== undefined
        ? m.fixedQty
        : parseFloat((sqft * m.qtyFactor).toFixed(1));
    const total = Math.round(qty * m.price[budget]);
    return { ...m, qty, unitPrice: m.price[budget], total };
  });
}
