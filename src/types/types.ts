export interface Artwork {
  id: number;
  title: string;
  place_of_origin: string;
}

export interface ArtworkApiResponse {
  data: Array<{
    id: number;
    title: string;
    place_of_origin?: string;
  }>;
  pagination: {
    total: number;
    limit: number;
    offset: number;
    total_pages: number;
    current_page: number;
  };
}
