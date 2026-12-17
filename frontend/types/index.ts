// Shared REST response types. Field names and nullability follow README sections 3–4.
export interface Artist {
  id: number;
  name: string;
  photo: string | null;
  country: string;
  biography: string;
  startedYear: number;
}

export interface Label {
  id: number;
  name: string;
  logo: string | null;
  country: string;
  foundedYear: number;
  description: string;
}

export interface Vinyl {
  id: number;
  title: string;
  cover: string | null;
  year: number;
  genre: string;
  description: string;
  trackCount: number;
  /** Whole minutes, as in the API contract (not seconds). */
  duration: number;
  vinylColor: string;
  artistId: number;
  labelId: number;
}

export interface VinylWithRelations extends Vinyl {
  artist: Artist;
  label: Label;
}

export interface ArtistDetails extends Artist {
  vinyls: VinylWithRelations[];
}

export interface LabelDetails extends Label {
  vinyls: VinylWithRelations[];
}
