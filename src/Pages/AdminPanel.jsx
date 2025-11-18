import React, { useContext, useMemo } from 'react';
import './CSS/AdminPanel.css';
import { AuthContext } from '../Context/AuthContext';

const formatDate = (value) => {
  if (!value) {
    return '—';
  }
  try {
    return new Date(value).toLocaleString();
  } catch {
    return value;
  }
};

const AdminPanel = () => {
  const { currentUser, users, activityLog, clearActivity } = useContext(AuthContext);

  const memberCount = useMemo(() => users.filter((user) => user.role !== 'admin').length, [users]);

  const latestLogin = useMemo(
    () => activityLog.find((entry) => entry.type === 'login'),
    [activityLog]
  );

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="admin-guard">
        <h1>Admin access only</h1>
        <p>Sign in as admin (admin@shopper.com / admin123) to open the dashboard.</p>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <div>
          <p className="admin-kicker">Admin Dashboard</p>
          <h1>Hello, {currentUser.name}</h1>
          <p className="admin-subtitle">
            Monitor registrations and login activity in real time without leaving the shop.
          </p>
        </div>
        <button
          className="admin-clear"
          onClick={clearActivity}
          disabled={!activityLog.length}
        >
          Clear notifications
        </button>
      </header>

      <section className="admin-grid">
        <article className="admin-card">
          <p className="label">Total users</p>
          <p className="value">{users.length}</p>
        </article>

        <article className="admin-card">
          <p className="label">Customers</p>
          <p className="value">{memberCount}</p>
        </article>

        <article className="admin-card">
          <p className="label">Last login</p>
          <p className="value">{latestLogin?.user?.name || '—'}</p>
          <p className="muted">{latestLogin ? formatDate(latestLogin.timestamp) : 'Waiting for activity'}</p>
        </article>
      </section>

      <section className="admin-users">
        <div className="section-heading">
          <h2>Registered users</h2>
          <span>{memberCount} customers</span>
        </div>
        <div className="admin-table">
          <div className="admin-table-head">
            <span>Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Joined</span>
          </div>
          {users.map((user) => (
            <div key={user.id} className="admin-table-row">
              <span>{user.name}</span>
              <span>{user.email}</span>
              <span className={`role role-${user.role}`}>{user.role}</span>
              <span>{formatDate(user.createdAt)}</span>
            </div>
          ))}
          {!users.length && <p>No users registered yet.</p>}
        </div>
      </section>

      <section className="admin-activity">
        <div className="section-heading">
          <h2>Notifications</h2>
          <span>{activityLog.length} events</span>
        </div>
        <div className="activity-list">
          {activityLog.length ? (
            activityLog.map((entry) => (
              <div key={entry.id} className="activity-item">
                <span className={`badge badge-${entry.type}`}>{entry.type}</span>
                <div>
                  <p>{entry.message}</p>
                  <small>{formatDate(entry.timestamp)}</small>
                </div>
              </div>
            ))
          ) : (
            <p className="muted">No recent login or registration events.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminPanel;


