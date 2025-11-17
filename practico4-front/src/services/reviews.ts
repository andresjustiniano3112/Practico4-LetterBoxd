import { apiClient } from "./apiClient";
import type { Review } from "../types/api";

export const getMyReviews = async (): Promise<Review[]> => {
    const response = await apiClient.get<Review[]>("/reviews/me");
    return response.data;
};

export const createReview = async (movieId: number, rating: number, text: string): Promise<Review> => {
    const response = await apiClient.post<Review>("/reviews", {
        movieId,
        rating,
        text,
    });
    return response.data;
};

export const updateReview = async (
    reviewId: number,
    rating?: number,
    text?: string,
): Promise<Review> => {
    const response = await apiClient.patch<Review>(`/reviews/${reviewId}`, {
        rating,
        text,
    });
    return response.data;
};

export const deleteReview = async (reviewId: number): Promise<void> => {
    await apiClient.delete(`/reviews/${reviewId}`);
};
