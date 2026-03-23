import { useState, useEffect } from 'react';

export function useCountdown(nextClaimTime: Date | null, onComplete?: () => void) {
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  useEffect(() => {
    if (!nextClaimTime) {
      setCooldownRemaining(0);
      return;
    }

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const target = nextClaimTime.getTime();
      const diff = Math.floor((target - now) / 1000);
      
      if (diff <= 0) {
        setCooldownRemaining(0);
        clearInterval(interval);
        if (onComplete) onComplete();
      } else {
        setCooldownRemaining(diff);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [nextClaimTime, onComplete]);

  return { cooldownRemaining };
}
