import { useMemo, type ActionDispatch } from "react";

import type { Category } from "../Types";
import type { ActivityAction, ActivityState } from "../reducers/activityReducer";
import { categories } from "../data/categories";

import ActivityItem from "./ActivityItem";

type ActivityListProps = {
    activities: ActivityState['activities'];
    activityDispatch: ActionDispatch<[action: ActivityAction]>;
}    

export default function ActivityList({ activities, activityDispatch }: ActivityListProps) {
    const categoriesData = categories.reduce((prev, curr) => Object.assign(prev, { [curr.id]: curr }), {} as Record<Category['id'], Category>);

    const emptyList = useMemo(() => {
        return Object.keys(activities).length === 0;
    }, [activities]);

    return (
        <div className="w-full py-12 px-3">
            <div className="max-w-6xl mx-auto px-8">
                <h3 className="text-3xl font-bold text-center capitalize mb-4">Activity List</h3>

                <div className="space-y-4 px-3">
                    {emptyList ? (
                        <h4 className="text-lg text-medium text-gray-500 text-center">You'll see your activities here</h4>
                    ) : (
                        Object.values(activities).map(activity => (
                            <ActivityItem activity={activity} category={categoriesData[activity.category]} activityDispatch={activityDispatch} key={activity.id} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
