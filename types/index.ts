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

export interface Product {
    id: number;
    nombre: string;
    descripcion: string;
    precio: string; 
    imagen_url: string;
    categoria_id: number;
    disponible: boolean;
    created_at: string;
    categoria_nombre: string;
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
