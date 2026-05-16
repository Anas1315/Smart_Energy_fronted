import { useEffect } from 'react';

export function useNotifications() {
  useEffect(() => {
    const enabled = localStorage.getItem('notifications') === 'true';
    if (enabled && 'Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  }, []);

  const sendDesktopNotification = (title: string, body: string) => {
    if (
      localStorage.getItem('notifications') === 'true' &&
      'Notification' in window &&
      Notification.permission === 'granted'
    ) {
      new Notification(title, { body, icon: '/favicon.ico' });
    }
  };

  const toggleNotifications = (enabled: boolean) => {
    localStorage.setItem('notifications', String(enabled));
    if (enabled && 'Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  };

  const isEnabled = localStorage.getItem('notifications') === 'true';

  return { sendDesktopNotification, toggleNotifications, isEnabled };
}
