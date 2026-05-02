import { formatDisplayDate } from '../utils/date.js';

function NotificationList({ notifications }) {
  return (
    <div className="notification-list" aria-label="Campus notifications">
      {notifications.map((notification) => (
        <article className="notification-card" key={notification.id}>
          <div className="notification-meta">
            <span>{notification.category}</span>
            <time dateTime={notification.date}>
              {formatDisplayDate(notification.date)}
            </time>
          </div>
          <h3>{notification.title}</h3>
          <p>{notification.message}</p>
        </article>
      ))}
    </div>
  );
}

export default NotificationList;

