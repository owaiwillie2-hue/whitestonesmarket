import { useEffect, useState } from 'react';

interface FloatingNotification {
  id: string;
  username: string;
  amount: number;
  type: 'deposit' | 'withdraw';
  country: string;
  duration: number;
}

const countryFlags: Record<string, string> = {
  'Nigeria': '🇳🇬',
  'United States': '🇺🇸',
  'United Kingdom': '🇬🇧',
  'Canada': '🇨🇦',
  'Australia': '🇦🇺',
  'Germany': '🇩🇪',
  'France': '🇫🇷',
  'India': '🇮🇳',
  'Brazil': '🇧🇷',
  'Mexico': '🇲🇽',
  'South Africa': '🇿🇦',
  'Kenya': '🇰🇪',
  'Ghana': '🇬🇭',
  'Egypt': '🇪🇬',
  'UAE': '🇦🇪',
};

const firstNames = ['John', 'Maria', 'Ahmed', 'Sofia', 'David', 'Emma', 'Michael', 'Priya', 'Carlos', 'Lisa'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
const countries = Object.keys(countryFlags);

const generateRandomNotification = (): FloatingNotification => {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const country = countries[Math.floor(Math.random() * countries.length)];
  const type = Math.random() > 0.5 ? 'deposit' : 'withdraw';
  const amount = Math.floor(Math.random() * 50000) + 100;

  return {
    id: `notif-${Date.now()}-${Math.random()}`,
    username: `${firstName} ${lastName}`,
    amount,
    type,
    country,
    duration: 5000,
  };
};

const FloatingNotificationItem = ({ notification }: { notification: FloatingNotification }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, notification.duration);

    return () => clearTimeout(timer);
  }, [notification.duration]);

  if (!isVisible) return null;

  const bgColor = notification.type === 'deposit' ? 'bg-green-500' : 'bg-blue-500';
  const flag = countryFlags[notification.country] || '🌍';

  return (
    <div className="animate-fade-in-up fixed bottom-4 right-4 z-40">
      <div className={`${bgColor} text-white rounded-lg shadow-xl p-4 max-w-xs transform transition-all duration-300`}>
        <div className="flex items-center justify-between mb-2">
          <p className="font-semibold text-sm">{notification.username}</p>
          <span className="text-lg">{flag}</span>
        </div>
        <p className="text-sm opacity-90">
          {notification.type === 'deposit' ? 'Deposited' : 'Withdrew'}{' '}
          <span className="font-bold">${notification.amount.toLocaleString()}</span>
        </p>
      </div>
    </div>
  );
};

export const FloatingNotifications = () => {
  const [notifications, setNotifications] = useState<FloatingNotification[]>([]);

  useEffect(() => {
    const showNotification = () => {
      const newNotif = generateRandomNotification();
      setNotifications((prev) => [...prev, newNotif]);

      const removeTimer = setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== newNotif.id));
      }, newNotif.duration + 500);

      return () => clearTimeout(removeTimer);
    };

    // Show first notification immediately
    showNotification();

    // Show new notifications every 4-6 seconds
    const interval = setInterval(() => {
      showNotification();
    }, 4000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-0 right-0 pointer-events-none">
      {notifications.map((notif) => (
        <FloatingNotificationItem key={notif.id} notification={notif} />
      ))}
    </div>
  );
};
