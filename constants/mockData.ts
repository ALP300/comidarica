import { Category, Order, Restaurant, User } from '../types';

export const CATEGORIES: Category[] = [
    {
        id: '1',
        name: 'Burger',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
    },
    {
        id: '2',
        name: 'Pizza',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
    },
    {
        id: '3',
        name: 'Sushi',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60',
    },
    {
        id: '4',
        name: 'Asian',
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=60',
    },
];

export const RESTAURANTS: Restaurant[] = [
    {
        id: '1',
        name: 'Burger King',
        rating: 4.5,
        deliveryTime: '25-35 min',
        deliveryFee: 1.99,
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&auto=format&fit=crop&q=60',
        categories: ['1'],
        dishes: [
            {
                id: '101',
                name: 'Whopper',
                description: 'Flame-grilled beef patty, topped with tomatoes, fresh cut lettuce, mayo, pickles, a swirl of ketchup, and sliced white onions on a soft sesame seed bun.',
                price: 5.99,
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
            },
            {
                id: '102',
                name: 'Cheeseburger',
                description: 'Classic cheeseburger with a signature flame-grilled beef patty.',
                price: 2.99,
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
            }
        ]
    },
    {
        id: '2',
        name: 'Pizza Hut',
        rating: 4.2,
        deliveryTime: '30-45 min',
        deliveryFee: 2.49,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
        categories: ['2'],
        dishes: [
            {
                id: '201',
                name: 'Pepperoni Lover\'s',
                description: 'Double pepperoni and extra cheese.',
                price: 14.99,
                image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60',
            }
        ]
    },
    {
        id: '3',
        name: 'Sushi Master',
        rating: 4.8,
        deliveryTime: '40-55 min',
        deliveryFee: 3.99,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60',
        categories: ['3', '4'],
        dishes: []
    },
];

export const MOCK_USER: User = {
    id: 'u1',
    name: 'Aitor',
    email: 'aitor@example.com',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60',
};

export const MOCK_ORDERS: Order[] = [
    {
        id: 'o1',
        restaurantName: 'Burger King',
        date: 'Dec 4, 12:30 PM',
        total: 15.99,
        status: 'Delivered',
        items: ['Whopper', 'Fries', 'Coke']
    },
    {
        id: 'o2',
        restaurantName: 'Pizza Hut',
        date: 'Nov 28, 8:15 PM',
        total: 24.50,
        status: 'Delivered',
        items: ['Pepperoni Pizza']
    }
];
