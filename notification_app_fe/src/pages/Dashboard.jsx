import { useEffect, useState } from "react";
import { fetchNotifications } from "../services/notificationService";
import "../styles/dashboard.css";

const TYPE_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function Dashboard() {
  const [notifications, setNotifications] = useState([]);
  const [priorityList, setPriorityList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [limit, setLimit] = useState(10);

  const [readIds, setReadIds] = useState(new Set());

  useEffect(() => {
    loadNotifications();
  }, [page, type]);

  async function loadNotifications() {
    setLoading(true);

    const data = await fetchNotifications({
      page,
      limit,
      type
    });

    setNotifications(data);

    const top = computePriority(data, limit);
    setPriorityList(top);

    setLoading(false);
  }

  function computePriority(data, limit) {
    return data
      .map((n) => ({
        ...n,
        score:
          (TYPE_WEIGHTS[n.Type] || 0) * 1000000000000 +
          new Date(n.Timestamp).getTime()
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  function markAsRead(id) {
    setReadIds((prev) => new Set(prev).add(id));
  }

  return (
    <div className="container">
      <h2 className="section-title">Campus Notifications</h2>

      {/* Controls */}
      <div className="controls">
        <select onChange={(e) => setType(e.target.value)}>
          <option value="">All</option>
          <option value="Event">Event</option>
          <option value="Result">Result</option>
          <option value="Placement">Placement</option>
        </select>

        <select onChange={(e) => setLimit(Number(e.target.value))}>
          <option value={10}>Top 10</option>
          <option value={15}>Top 15</option>
          <option value={20}>Top 20</option>
        </select>
      </div>

      {/* Priority Inbox */}
      <div className="card-section priority">
        <h3>🔥 Priority Inbox</h3>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid">
            {priorityList.map((n) => (
              <div
                key={n.ID}
                className={`card ${
                  readIds.has(n.ID) ? "read" : "unread"
                }`}
                onClick={() => markAsRead(n.ID)}
              >
                <span className={`badge ${n.Type.toLowerCase()}`}>
                  {n.Type}
                </span>
                <p>{n.Message}</p>
                <small>{n.Timestamp}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* All Notifications */}
      <div className="card-section">
        <h3>📋 All Notifications</h3>

        <div className="grid">
          {notifications.map((n) => (
            <div
              key={n.ID}
              className={`card ${
                readIds.has(n.ID) ? "read" : "unread"
              }`}
              onClick={() => markAsRead(n.ID)}
            >
              <span className={`badge ${n.Type.toLowerCase()}`}>
                {n.Type}
              </span>
              <p>{n.Message}</p>
              <small>{n.Timestamp}</small>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="pagination">
          <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>
            Prev
          </button>
          <span>Page {page}</span>
          <button onClick={() => setPage((p) => p + 1)}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;