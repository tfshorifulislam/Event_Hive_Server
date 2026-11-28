export interface IEvent {
    title: string;
    description: string;
    category: string;
    date: string;
    location: string;
    total_seats: number;
    price: number;
}
export interface IUpdateEvent {
    title?: string;
    description?: string;
    category?: string;
    date?: string;
    location?: string;
    total_seats?: number;
    price?: number;
}
export interface IAuthUser {
    id: number;
    role: string;
}
//# sourceMappingURL=event.interface.d.ts.map