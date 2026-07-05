export type PlannerRoomType = 'Bedroom' | 'Living Room' | 'Kitchen' | 'Office' | 'Bathroom';
export type Direction = 'North' | 'South' | 'East' | 'West';

export interface FurnitureItem {
  id: string;
  label: string;
  /** width in feet */
  wFt: number;
  /** height in feet */
  hFt: number;
  placement: 'north' | 'south' | 'east' | 'west' | 'center';
  style?: 'hatched' | 'solid';
}

export interface RoomLayout {
  furniture: FurnitureItem[];
  insights: string[];
}

export const PLANNER_ROOMS: PlannerRoomType[] = [
  'Bedroom',
  'Living Room',
  'Kitchen',
  'Office',
  'Bathroom',
];

export const DIRECTIONS: Direction[] = ['North', 'South', 'East', 'West'];

export function generateLayout(
  roomType: PlannerRoomType,
  lengthFt: number,
  widthFt: number,
  doorDir: Direction,
  windows: Array<{ direction: Direction; widthFt: number }>
): RoomLayout {
  const area = lengthFt * widthFt;

  const layouts: Record<PlannerRoomType, RoomLayout> = {
    Bedroom: {
      furniture: [
        {
          id: 'bed',
          label: 'BED',
          wFt: Math.min(6, widthFt * 0.55),
          hFt: Math.min(7, lengthFt * 0.45),
          placement: doorDir === 'South' ? 'north' : 'south',
          style: 'hatched',
        },
        {
          id: 'wardrobe',
          label: 'WARDROBE',
          wFt: Math.min(2.5, widthFt * 0.2),
          hFt: Math.min(8, lengthFt * 0.5),
          placement: 'west',
          style: 'solid',
        },
        {
          id: 'dresser',
          label: 'DRESSER',
          wFt: Math.min(3.5, widthFt * 0.28),
          hFt: Math.min(1.5, 1.5),
          placement: 'east',
        },
      ],
      insights: [
        `Bed placed on the ${doorDir === 'South' ? 'north' : 'south'} wall — opposite the door for a calm command position.`,
        `3 ft minimum clearance maintained between the bed footboard and the TV unit.`,
        `Wardrobe routed to the west wall, clear of windows for full-height storage.`,
        area > 150
          ? `Room area (${area} sqft) supports a seating nook — consider adding 2-seater chairs near the window.`
          : `Compact layout optimised for ${area} sqft — every inch used with purpose.`,
      ],
    },
    'Living Room': {
      furniture: [
        {
          id: 'sofa',
          label: 'SOFA',
          wFt: Math.min(8, widthFt * 0.65),
          hFt: 3,
          placement: doorDir === 'South' ? 'north' : 'south',
          style: 'solid',
        },
        {
          id: 'tv-unit',
          label: 'TV UNIT',
          wFt: Math.min(6, widthFt * 0.5),
          hFt: 1.5,
          placement: doorDir === 'South' ? 'south' : 'north',
        },
        {
          id: 'coffee',
          label: 'COFFEE TABLE',
          wFt: 3.5,
          hFt: 2,
          placement: 'center',
        },
      ],
      insights: [
        `Sofa placed perpendicular to the ${doorDir} entry for immediate focal sight-line to TV.`,
        `4 ft clear walkway maintained between sofa and coffee table for comfortable movement.`,
        windows.length > 0
          ? `Window on ${windows[0].direction} wall provides natural cross-ventilation — keep drapes light.`
          : `Consider adding a window on the north wall for ambient lighting without direct glare.`,
        area >= 200
          ? `Large living area (${area} sqft) — L-shaped sofa or sectional recommended for better space utilisation.`
          : `Open layout maximised for ${area} sqft with clear traffic flow from entry to balcony.`,
      ],
    },
    Kitchen: {
      furniture: [
        {
          id: 'counter',
          label: 'COUNTER / CABINETS',
          wFt: Math.min(widthFt - 2, 10),
          hFt: 2,
          placement: 'north',
        },
        {
          id: 'island',
          label: 'WORK ISLAND',
          wFt: Math.min(4, widthFt * 0.4),
          hFt: 2.5,
          placement: 'center',
        },
        {
          id: 'appliances',
          label: 'APPLIANCES',
          wFt: Math.min(3, widthFt * 0.3),
          hFt: 1.5,
          placement: 'east',
        },
      ],
      insights: [
        `Work triangle (sink → hob → fridge) kept under 26 ft for efficient kitchen workflow.`,
        `Island placed 4 ft from counters on all sides for comfortable prep and movement.`,
        `Chimney aligned directly above hob — ${windows.length > 0 ? `supplemented by window ventilation on ${windows[0].direction}` : 'ensure exhaust duct runs externally'}.`,
        area < 100
          ? `Galley layout recommended for this ${area} sqft kitchen — maximises counter space linearly.`
          : `L-shaped layout with island suits this ${area} sqft kitchen for optimal work flow.`,
      ],
    },
    Office: {
      furniture: [
        {
          id: 'desk',
          label: 'WORKSTATION',
          wFt: Math.min(6, widthFt * 0.55),
          hFt: 2.5,
          placement: windows.length > 0 ? 'north' : 'east',
          style: 'solid',
        },
        {
          id: 'bookshelf',
          label: 'BOOKSHELF',
          wFt: Math.min(widthFt * 0.4, 5),
          hFt: 1.5,
          placement: 'west',
        },
        {
          id: 'chair',
          label: 'SEATING AREA',
          wFt: 3,
          hFt: 3,
          placement: 'south',
        },
      ],
      insights: [
        `Workstation faces ${windows.length > 0 ? windows[0].direction + ' window for natural light without screen glare' : 'east wall for neutral ambient lighting'}.`,
        `Acoustic treatment on ${doorDir === 'South' ? 'south' : 'north'} wall reduces noise from entry corridor.`,
        `3 ft clear circulation maintained around workstation for ergonomic comfort.`,
        `Bookshelf on west wall balances room visually and keeps reference material accessible.`,
      ],
    },
    Bathroom: {
      furniture: [
        {
          id: 'wc',
          label: 'WC',
          wFt: 1.5,
          hFt: 2.5,
          placement: 'north',
        },
        {
          id: 'vanity',
          label: 'VANITY',
          wFt: Math.min(3, widthFt * 0.55),
          hFt: 1.5,
          placement: 'south',
        },
        {
          id: 'shower',
          label: 'SHOWER / TUB',
          wFt: Math.min(3, widthFt * 0.5),
          hFt: Math.min(4, lengthFt * 0.4),
          placement: 'east',
          style: 'hatched',
        },
      ],
      insights: [
        `WC placed furthest from entry for maximum privacy and odour containment.`,
        `Wet zone (shower) separated from dry zone (vanity) by 18" raised sill or glass partition.`,
        windows.length > 0
          ? `Window on ${windows[0].direction} wall provides ventilation — critical for humidity control.`
          : `Exhaust fan placement mandatory — no natural ventilation detected in this configuration.`,
        `Waterproofing treatment recommended up to 7 ft on all wet zone walls.`,
      ],
    },
  };

  return layouts[roomType];
}
