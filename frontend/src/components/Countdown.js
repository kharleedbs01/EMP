import { useState, useEffect } from 'react';

const Countdown = ({ deadline }) => {
  const [timeLeft, setTimeLeft] = useState({});
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const calc = () => {
      const diff = new Date(deadline) - new Date();
      if (diff <= 0) { setExpired(true); return; }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    calc();
    const timer = setInterval(calc, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  if (expired) return <span className="deadline-passed">⏰ Deadline Passed</span>;

  return (
    <div className="countdown">
      <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>Closes in:</span>
      {[
        { val: timeLeft.days, label: 'Days' },
        { val: timeLeft.hours, label: 'Hrs' },
        { val: timeLeft.mins, label: 'Min' },
        { val: timeLeft.secs, label: 'Sec' },
      ].map(({ val, label }) => (
        <div key={label} className="countdown-item">
          <div className="countdown-num">{String(val).padStart(2, '0')}</div>
          <div className="countdown-label">{label}</div>
        </div>
      ))}
    </div>
  );
};

export default Countdown;
