import { apiClient } from "./apiClient";
import type { Movie } from "../types/api";

export const getTopMovies = async (): Promise<Movie[]> => {
    const response = await apiClient.get<Movie[]>("/movies/top");
    return response.data;
};

export const getMovieById = async (id: number): Promise<Movie> => {
    const response = await apiClient.get<Movie>(`/movies/${id}`);
    return response.data;
};


export const createMovie = async (title: string, year: number, imageUrl: string): Promise<Movie> => {
    const response = await apiClient.post<Movie>("/movies", {
        title,
        year,
        imageUrl,
    });
    return response.data;
};

export async function getAllMovies(): Promise<Movie[]> {
    const res = await apiClient.get<Movie[]>("/movies");
    return res.data;
}
