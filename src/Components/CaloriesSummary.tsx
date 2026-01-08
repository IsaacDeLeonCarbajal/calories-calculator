import { useMemo } from "react";

import type { Category } from "../Types";
import { categories } from "../data/categories";
import type { ActivityState } from "../reducers/activityReducer";

type CaloriesSummaryProps = {
    activities: ActivityState['activities'];
};

export default function CaloriesSummary({ activities }: CaloriesSummaryProps) {
    const groupedCategories = categories.reduce((prev, curr) => ({
        ...prev,
        [curr.multiplier]: [...prev[curr.multiplier] ?? [], curr.id],
    }), {} as Record<Category['multiplier'], Category['id'][]>);

    const caloriesSummary = Object.entries(groupedCategories)
        .reduce((prev, [key, cats]) => {
            return {
                ...prev,
                [key]: activities.reduce((prevSubtotal, currAct) => cats.includes(currAct.category) ? prevSubtotal + currAct.calories : prevSubtotal, 0),
            };
        }, {} as Record<Category['multiplier'], number>);

    const total = useMemo(() => {
        return Object.entries(caloriesSummary)
            .reduce((prev, [key, subtotal]) => {
                return prev + (parseInt(key) * subtotal);
            }, 0);
    }, [caloriesSummary]);

    const fullSummary = useMemo(() => {
        return {
            'consumed': caloriesSummary[1],
            'burned': caloriesSummary[-1],
            'total': total,
        };
    }, [caloriesSummary, total]);

    return (
        <div className="w-full bg-gray-900 text-white py-12 px-3">
            <div className="max-w-6xl mx-auto rounded-2xl">
                <h3 className="text-3xl font-bold text-center capitalize mb-4">Calories Summary</h3>

                <div className="flex justify-around">
                    {Object.entries(fullSummary).map(([label, value]) => (
                        <div className="grid text-center columns-1 space-y-2" key={label}>
                            <span className="text-5xl font-bold">{value}</span>
                            <span className="text-lg font-medium capitalize">{label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
