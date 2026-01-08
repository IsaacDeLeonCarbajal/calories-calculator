export type Activity = {
    id: string;
    category: number;
    name: string;
    calories: number;
}

export type Category = {
    id: number;
    name: string;
    color: string;
    multiplier: number;
}
