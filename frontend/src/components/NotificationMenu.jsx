import React, { useState, useEffect, useContext } from 'react';
import { Bell, Heart, MessageCircle, UserPlus, Check } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { fetchSocialNotifications, markSocialNotificationsRead } from '../services/api';
import './NotificationMenu.css';

const NotificationMenu = () => {
  const { user } = useContext(AuthContext);
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      loadNotifications();
      const interval = setInterval(loadNotifications, 10000); // Check every 10s
      return () => clearInterval(interval);
    }
  }, [user]);

  const loadNotifications = async () => {
    const data = await fetchSocialNotifications();
    if (data) {
      setNotifications(data);
      setUnreadCount(data.filter(n => !n.read).length);
    }
  };

  const handleToggle = async () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState && unreadCount > 0) {
      await markSocialNotificationsRead();
      setUnreadCount(0);
    }
  };

  if (!user) return null;

  const getNotifIcon = (type) => {
    switch (type) {
      case 'LIKE': return <Heart size={14} color="#ef4444" />;
      case 'COMMENT': return <MessageCircle size={14} color="#38bdf8" />;
      case 'FOLLOW': return <UserPlus size={14} color="#10b981" />;
      default: return <Bell size={14} color="#eab308" />;
    }
  };

  return (
    <div className="notif-wrapper">
      <button className="notif-bell-btn" onClick={handleToggle} title="Notifications">
        <Bell size={18} />
        {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
      </button>

      {isOpen && (
        <div className="notif-dropdown glass-panel animate-fade-in">
          <div className="notif-header">
            <h4>Notifications</h4>
            {unreadCount > 0 && <span className="notif-unread-text">{unreadCount} new</span>}
          </div>

          <div className="notif-list">
            {notifications.length === 0 ? (
              <div className="notif-empty">No notifications yet</div>
            ) : (
              notifications.map(n => (
                <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                  <div className="notif-type-icon">{getNotifIcon(n.type)}</div>
                  <div className="notif-text">
                    <p>{n.message}</p>
                    <span className="notif-time">{new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationMenu;
