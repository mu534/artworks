import axios from "axios";
import type { Artwork, ArtworkApiResponse } from "../types/types";

export const fetchArtworks = async (
  page: number,
  limit: number = 10
): Promise<{ data: Artwork[]; total: number }> => {
  try {
    const res = await axios.get<ArtworkApiResponse>(
      `/api/v1/artworks?page=${page}&limit=${limit}&fields=id,title,place_of_origin,artist_display,inscriptions,date_start,date_end`,
      { timeout: 10000 }
    );

    const artworks: Artwork[] = res.data.data.map((item) => ({
      id: item.id,
      title: item.title,
      place_of_origin: item.place_of_origin ?? "Unknown",
      artist_display: item.artist_display ?? "Unknown",
      inscriptions: item.inscriptions ?? null,
      date_start: item.date_start ?? null,
      date_end: item.date_end ?? null,
    }));

    return { data: artworks, total: res.data.pagination.total };
  } catch (err: unknown) {
    console.error("Failed to fetch artworks:", (err as Error).message || err);
    return { data: [], total: 0 };
  }
};
