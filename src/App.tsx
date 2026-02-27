import { useEffect } from 'react';

import Header from './Components/Header';
import MainForm from './Components/MainForm';
import ActivityList from './Components/ActivityList';
import CaloriesSummary from './Components/CaloriesSummary';
import { useActivity } from './hooks/useActivity';

function App() {
  const { activityState } = useActivity();

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(activityState.activities));
  }, [activityState.activities]);

  return (
    <>
      <Header emptyList={Object.keys(activityState.activities).length === 0} />

      <MainForm />

      <CaloriesSummary activities={activityState.activities} />

      <ActivityList activities={activityState.activities} />
    </>
  )
}

export default App
