import { useState, useEffect } from 'react';
import api from '../utils/api';

const AnnouncementBar = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    api.get('/announcements').then(({ data }) => {
      setAnnouncements(data.filter(a => a.active));
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (announcements.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent(c => (c + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [announcements.length]);

  if (announcements.length === 0) return null;
  const ann = announcements[current];

  return (
    <div className={`announcement-bar ${ann.type || 'info'}`}>
      <span style={{ fontWeight: 700, fontSize: 13 }}>
        {ann.type === 'urgent' ? '🚨 URGENT' : ann.type === 'warning' ? '⚠️ NOTICE' : '📢 ANNOUNCEMENT'}
      </span>
      <span>{ann.text}</span>
      {announcements.length > 1 && (
        <span style={{ fontSize: 12, opacity: 0.7 }}>{current + 1}/{announcements.length}</span>
      )}
    </div>
  );
};

export default AnnouncementBar;
