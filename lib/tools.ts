export type ToolCategory =
  | 'Power Tools'
  | 'Garden'
  | 'Kitchen'
  | 'Camping'
  | 'Ladders & Garage';

export interface PublicTool {
  id: string;
  name: string;
  category: ToolCategory;
}

export const PUBLIC_AVAILABLE_TOOLS: PublicTool[] = [
  { id: 't-01', name: '18V Brushless Cordless Drill & Bit Set', category: 'Power Tools' },
  { id: 't-02', name: 'Random Orbital Sander (5-inch)', category: 'Power Tools' },
  { id: 't-03', name: 'Compact Circular Saw (6.5-inch)', category: 'Power Tools' },
  { id: 't-04', name: 'Oscillating Multi-Tool Kit', category: 'Power Tools' },
  { id: 't-05', name: 'Telescoping Bypass Loppers', category: 'Garden' },
  { id: 't-06', name: 'Electric Pressure Washer (1800 PSI)', category: 'Garden' },
  { id: 't-07', name: 'Broadcast Lawn Spreader', category: 'Garden' },
  { id: 't-08', name: 'Cordless Hedge Trimmer (22-inch)', category: 'Garden' },
  { id: 't-09', name: 'Stand Mixer (5-Quart Bowl)', category: 'Kitchen' },
  { id: 't-10', name: 'Electric Pasta Roller & Cutter', category: 'Kitchen' },
  { id: 't-11', name: 'Dehydrator (6-Tray Stainless)', category: 'Kitchen' },
  { id: 't-12', name: 'Immersion Circulator (Sous Vide)', category: 'Kitchen' },
  { id: 't-13', name: '4-Person Dome Tent & Footprint', category: 'Camping' },
  { id: 't-14', name: 'Dual-Burner Propane Camp Stove', category: 'Camping' },
  { id: 't-15', name: 'Rechargeable LED Area Lantern', category: 'Camping' },
  { id: 't-16', name: 'Insulated Hard Cooler (45-Quart)', category: 'Camping' },
  { id: 't-17', name: '24ft Aluminum Extension Ladder', category: 'Ladders & Garage' },
  { id: 't-18', name: 'Wet/Dry Shop Vacuum (12-Gallon)', category: 'Ladders & Garage' },
  { id: 't-19', name: 'HVLP Paint Sprayer & Drop Cloths', category: 'Ladders & Garage' },
  { id: 't-20', name: 'Torque Wrench & Metric Socket Set', category: 'Ladders & Garage' },
];

export const TOOL_CATEGORY_COUNT = new Set(
  PUBLIC_AVAILABLE_TOOLS.map((tool) => tool.category)
).size;