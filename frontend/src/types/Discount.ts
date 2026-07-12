export interface Discount {
    _id: string;
    name: string;
    type: string;
    value: number;
    appliesTo: string;
    target: string | null;
    priority: number;
}