export interface Category {
    id: string;
    name: string;
    image: string;
}

export interface Dish {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    calories?: number;
}

export interface Restaurant {
    id: string;
    name: string;
    rating: number;
    deliveryTime: string;
    deliveryFee: number;
    image: string;
    categories: string[]; // Category IDs
    dishes: Dish[];
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
}

export interface Order {
    id: string;
    restaurantName: string;
    date: string;
    total: number;
    status: 'Delivered' | 'Processing' | 'Cancelled';
    items: string[];
}
