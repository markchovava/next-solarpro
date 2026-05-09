export interface ServiceInterface {
    id: number | string; // Flexibility for UUIDs or database IDs
    name: string;
    description: string;
    image: string; // Typically a URL path or imported asset string
    category?: string; // Optional: e.g., 'Residential', 'Industrial'
    price?: number; // Optional: for services with a starting rate
    href: string
}