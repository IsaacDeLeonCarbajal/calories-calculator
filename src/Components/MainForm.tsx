import type { ActionDispatch, ChangeEvent, FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";

import type { Activity } from "../Types";
import { categories } from "../data/categories";
import { parsers } from "../data/parsers";
import type { ActivityAction } from "../reducers/activityReducer";
import { createEmptyActivity } from "../utils";

type MainFormProps = {
    activityDispatch: ActionDispatch<[action: ActivityAction]>;
    selectedActivity?: Activity;
    // TODO: Refactor to event onSubmit
}

export default function MainForm({ activityDispatch, selectedActivity }: MainFormProps) {
    const [activity, setActivity] = useState<Activity>(createEmptyActivity());

    useEffect(() => {
        if (selectedActivity === undefined)
            return;

        setActivity({ ...selectedActivity });
    }, [selectedActivity]);

    const isValid = useMemo(() => {
        return activity.category != 0 &&
            activity.name.trim() != '' &&
            activity.calories > 0;
    }, [activity]);

    const categoryName = useMemo(() => {
        if (!activity.category)
            return '';

        return categories.filter((cat) => cat.id == activity.category).at(0)?.name;
    }, [activity.category]);

    const handleChange = (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        setActivity({
            ...activity,
            [e.target.id]: parsers[e.target.id](e.target.value),
        });
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        activityDispatch({ type: 'save', payload: { activity } });

        setActivity(createEmptyActivity());
    }

    return (
        <div className="w-full bg-lime-500 py-12 px-3">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl p-8 shadow">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-2">
                        <label htmlFor="category" className="font-medium">Activity Category</label>
                        <select id="category" value={activity.category} onChange={handleChange} className="border border-slate-300 p-2 rounded-lg">
                            <option value={0} hidden>Select an Option</option>
                            {categories.map((cat) => (
                                <option value={cat.id} key={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="name" className="font-medium">Activity Name</label>
                        <input id="name" value={activity.name} onChange={handleChange} className="border border-slate-300 p-2 rounded-lg" type="text" placeholder="What did you do?" />
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="calories" className="font-medium">Calories</label>
                        <input id="calories" value={activity.calories} onChange={handleChange} className="border border-slate-300 p-2 rounded-lg" type="number" placeholder="How many calories?" step="1" min="0" />
                    </div>

                    <div className="grid">
                        <button className="text-lg font-bold text-white bg-black rounded-md cursor-pointer py-2 disabled:opacity-10 disabled:cursor-default" type="submit" disabled={!isValid}>
                            {selectedActivity ? 'Update' : 'Save'} {categoryName}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
