// src/api/artworkApi.ts
import axios from "axios";
import { Artwork, ArtworkApiResponse } from "../types/types";

const BASE_URL = "https://api.artic.edu/api/v1/artworks";

export const fetchArtworks = async (
  page: number,
  limit: number = 10
): Promise<{ data: Artwork[]; total: number }> => {
  try {
    const res = await axios.get<ArtworkApiResponse>(`${BASE_URL}?page=${page}&limit=${limit}`);
    return {
      data: res.data.data,
      total: res.data.pagination.total,
    };
  } catch (err) {
    console.error("Failed to fetch artworks:", err);
    return { data: [], total: 0 };
  }
};
