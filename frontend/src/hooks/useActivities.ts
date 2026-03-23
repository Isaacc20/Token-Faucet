import { useState } from 'react';

export interface Activity {
  id: number;
  type: string;
  message: string;
  timestamp: Date;
}

export function useActivities() {
  const [activities, setActivities] = useState<Activity[]>([]);

  const addActivity = (type: string, message: string) => {
    setActivities(prev => [{
      id: Date.now() + Math.random(),
      type,
      message,
      timestamp: new Date()
    }, ...prev].slice(0, 5));
  };

  return { activities, addActivity };
}
