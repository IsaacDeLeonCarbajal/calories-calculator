import { useReducer, type ReactNode } from "react";
import { ActivityContext } from "./ActivityContext";
import { activityReducer } from "../reducers/activityReducer";

type ActivityProviderProps = {
    children: ReactNode;
}

export default function ActivityProvider({ children }: ActivityProviderProps) {
    const getStoredActivities = () => {
        const stored = localStorage.getItem('activities');

        return stored ? JSON.parse(stored) : [];
    }

    const [activityState, activityDispatch] = useReducer(activityReducer, {
        activities: getStoredActivities(),
        selected: null,
    });


    return (
        <ActivityContext.Provider value={{activityState, activityDispatch}}>
            {children}
        </ActivityContext.Provider>
    );
}
