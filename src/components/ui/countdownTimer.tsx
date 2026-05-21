import { useState, useEffect } from 'react';
import styles from '../../pages/offers/ofertasPage.css';

interface TimeLeft {
  horas: number;
  min: number;
  seg: number;
  mil: number;
}

function getTimeUntilMidnight(): TimeLeft {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();

  return {
    horas: Math.floor(diff / (1000 * 60 * 60)),
    min: Math.floor((diff / (1000 * 60)) % 60),
    seg: Math.floor((diff / 1000) % 60),
    mil: Math.floor((diff % 1000) / 10),
  };
}

export function CountdownTimer() {
  const [time, setTime] = useState<TimeLeft>(getTimeUntilMidnight());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeUntilMidnight());
    }, 10);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number, digits = 2) => String(n).padStart(digits, '0');

  return (
    <div className={styles.countdown}>
      {[
        { value: pad(time.horas), label: 'Horas' },
        { value: pad(time.min), label: 'Min' },
        { value: pad(time.seg), label: 'Seg' },
        { value: pad(time.mil), label: 'Mil' },
      ].map((item, i) => (
        <div key={i} className={styles.countdownBlock}>
          <span className={styles.countdownNumber}>{item.value}</span>
          <span className={styles.countdownLabel}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}