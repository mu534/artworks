import axios from "axios";
import axiosRetry from "axios-retry";
import type { Artwork, ArtworkApiResponse } from "../types/types";

const apiClient = axios.create({ timeout: 30000 });

axiosRetry(apiClient, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => {
    return (
      axiosRetry.isNetworkOrIdempotentRequestError(error) ||
      error.code === "ECONNABORTED"
    );
  },
  onRetry: (retryCount, error) => {
    console.warn(`Retry ${retryCount} for ${error.message}`);
  },
});

export const fetchArtworks = async (
  page: number,
  limit: number = 10
): Promise<{ data: Artwork[]; total: number }> => {
  try {
    const originalUrl = `https://api.artic.edu/api/v1/artworks?page=${page}&limit=${limit}&fields=id,title,place_of_origin`;
    const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(
      originalUrl
    )}`;

    const res = await apiClient.get<ArtworkApiResponse>(proxyUrl);

    const artworks: Artwork[] = res.data.data.map((item) => ({
      id: item.id,
      title: item.title,
      place_of_origin: item.place_of_origin ?? "Unknown",
    }));

    return { data: artworks, total: res.data.pagination.total };
  } catch (err: unknown) {
    console.error(
      "Failed to fetch artworks:",
      err instanceof Error ? err.message : err
    );
    return { data: [], total: 0 };
  }
};
