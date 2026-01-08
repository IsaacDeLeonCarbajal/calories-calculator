import { useEffect, useMemo, useReducer } from 'react';

import { activityReducer } from './reducers/activityReducer';

import Header from './Components/Header';
import MainForm from './Components/MainForm';
import ActivityList from './Components/ActivityList';
import CaloriesSummary from './Components/CaloriesSummary';

function App() {
  const storedActivities = () => {
    const stored = localStorage.getItem('activities');

    return stored ? JSON.parse(stored) : [];
  }

  const [activityState, activityDispatch] = useReducer(activityReducer, {
    activities: storedActivities(),
    selected: null,
  });

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(activityState.activities));
  }, [activityState.activities]);

  const selectedActivity = useMemo(() => {
    if (activityState.selected == null)
      return undefined;

    return activityState.activities
      .filter(activity => activity.id === activityState.selected)
      .at(0);
  }, [activityState]);

  return (
    <>
      <Header emptyList={Object.keys(activityState.activities).length === 0} activityDispatch={activityDispatch} />

      <MainForm selectedActivity={selectedActivity} activityDispatch={activityDispatch} />

      <CaloriesSummary activities={activityState.activities} />

      <ActivityList activities={activityState.activities} activityDispatch={activityDispatch} />
    </>
  )
}

export default App
