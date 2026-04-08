function NotificationCard({ notification }) {
  return (
    <article className="card">
      <h3>{notification.title}</h3>
      <p>{notification.message}</p>
      <p className="meta">{notification.status}</p>
    </article>
  );
}

export default NotificationCard;

