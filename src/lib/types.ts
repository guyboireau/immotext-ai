export interface PropertyData {
  type: "appartement" | "maison" | "studio" | "loft" | "terrain" | "commerce" | "bureau";
  transaction: "vente" | "location";
  surface: string;
  pieces: string;
  prix: string;
  ville: string;
  quartier: string;
  atouts: string;
  ton: "luxe" | "standard" | "dynamique";
}

export interface GenerationResult {
  titre: string;
  annonce: string;
  creditsLeft: number;
}
