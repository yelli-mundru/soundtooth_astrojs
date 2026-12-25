export interface ClientItem {
  name: string;
  style: "sans" | "serif" | "italic" | "mono" | "wide";
}

export const CLIENTS: ClientItem[] = [
  { name: "MOONBREW", style: "sans" },
  { name: "Hearth & Loom", style: "serif" },
  { name: "KINETIX", style: "wide" },
  { name: "Meadow Co.", style: "italic" },
  { name: "Counter Lab", style: "serif" },
  { name: "POOLDAY", style: "sans" },
  { name: "THREADLINE", style: "mono" },
  { name: "Spot & Field", style: "italic" },
  { name: "APOTHECA", style: "wide" },
  { name: "RECESS", style: "sans" },
  { name: "ON PAR", style: "mono" },
  { name: "MOZI", style: "sans" },
  { name: "Solis Goods", style: "serif" },
  { name: "VERDANT", style: "wide" },
  { name: "Bramble", style: "italic" },
  { name: "NORTHBOUND", style: "mono" },
  { name: "KINDRED", style: "sans" },
  { name: "Loomhouse", style: "serif" },
  { name: "HALCYON", style: "wide" },
  { name: "Drift Club", style: "italic" },
];
