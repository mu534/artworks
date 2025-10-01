export interface Artwork {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string | null;
  date_start: number | null;
  date_end: number | null;
}

export interface ArtworkApiResponse {
  data: Array<{
    id: number;
    title: string;
    place_of_origin?: string;
    artist_display?: string;
    inscriptions?: string | null;
    date_start?: number | null;
    date_end?: number | null;
  }>;
  pagination: {
    total: number;
    limit: number;
    offset: number;
    total_pages: number;
    current_page: number;
  };
}
