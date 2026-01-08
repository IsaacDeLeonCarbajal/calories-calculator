import type { Activity } from "../Types";

export type ActivityState = {
    activities: Activity[];
    selected: Activity['id'] | null;
}

export type ActivityAction =
    { type: 'save', payload: { activity: Activity } } |
    { type: 'select', payload: { selected: Activity['id'] } } |
    { type: 'delete', payload: { deleted: Activity['id'] } } |
    { type: 'reset' };

export const activityReducer = (state: ActivityState, action: ActivityAction) => {
    switch (action.type) {
        case 'save': {
            let updatedActivities = [
                ...state.activities,
            ];

            if (state.selected == null) {
                updatedActivities.push(action.payload.activity);
            } else {
                updatedActivities = updatedActivities.map(activity => {
                    if (activity.id === state.selected)
                        return action.payload.activity;
                    else
                        return activity;
                });
            }

            return {
                ...state,
                activities: updatedActivities,
                selected: null,
            };
        }
        case 'select':
            return {
                ...state,
                selected: action.payload.selected,
            };
        case 'delete':
            return {
                ...state,
                activities: state.activities
                    .filter(activity => activity.id !== action.payload.deleted),
            };
        case 'reset':
            return {
                activities: [],
                selected: null,
            }
    }
}
