import type { ActionDispatch } from "react";
import { IconCircleX, IconEditCircle } from "@tabler/icons-react";

import type { Activity, Category } from "../Types";
import type { ActivityAction } from "../reducers/activityReducer";

type ActivityItemProps = {
    activity: Activity;
    category: Category;
    activityDispatch: ActionDispatch<[action: ActivityAction]>;
};

export default function ActivityItem({ activity, category, activityDispatch }: ActivityItemProps) {
    return (
        <div className="flex justify-between px-6 py-5 shadow">
            <div className="space-y-1">
                <span className={`text-md text-white font-bold uppercase rounded-e-lg -ms-8 px-4 py-2 ${category.color}`}>
                    {category.name}
                </span>

                <span className="block text-xl font-bold mt-4">
                    {activity.name}
                </span>

                <span className="block text-3xl text-lime-500 font-bold">
                    {activity.calories} Calories
                </span>
            </div>

            <div className="flex items-center space-x-2">
                <button onClick={() => activityDispatch({ type: 'select', payload: { selected: activity.id } })} className="text-amber-600 hover:cursor-pointer">
                    <IconEditCircle size={32} />
                </button>
                <button onClick={() => activityDispatch({ type: 'delete', payload: { deleted: activity.id } })} className="text-red-600 hover:cursor-pointer">
                    <IconCircleX size={32} />
                </button>
            </div>
        </div >
    );
}
