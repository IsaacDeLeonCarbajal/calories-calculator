export const parsers: Record<string, (v: string) => unknown> = {
    category: (v: string) => v ? parseInt(v) : '',
    name: (v: string) => v,
    calories: (v: string) => v ? parseFloat(v) : '',
};
