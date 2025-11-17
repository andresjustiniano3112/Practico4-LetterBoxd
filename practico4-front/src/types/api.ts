
export interface User {
    id: number;
    email: string;
    fullName: string;
}

export interface LoginResponse {
    access_token: string;
    user: User;
}

export interface Movie {
    id: number;
    title: string;
    year: number;
    imageUrl: string;
    avgRating?: number;          
    reviews?: Review[];          
}

export interface Review {
    id: number;
    rating: number;
    text: string;
    user: User;
    movie: Movie;
    createdAt: string;
    updatedAt: string;
}