import { v4 as uuidv4 } from "uuid";

import type { Activity } from "../Types";

export const createEmptyActivity = (): Activity => {
    return {
        id: uuidv4(),
        category: 0,
        name: '',
        calories: 0,
    };
}
