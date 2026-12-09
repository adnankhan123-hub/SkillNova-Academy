
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './AdminMessages.css';

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState('');

  // Fetch messages from MongoDB
  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/messages');
      setMessages(response.data.messages || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to load messages. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const unreadCount = messages.filter(
    message => message.status === 'Unread'
  ).length;

  const readCount = messages.filter(
    message => message.status === 'Read'
  ).length;

  const filteredMessages = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return messages.filter(message => {
      const matchesSearch =
        (message.name || '').toLowerCase().includes(search) ||
        (message.email || '').toLowerCase().includes(search) ||
        (message.subject || '').toLowerCase().includes(search) ||
        (message.message || '').toLowerCase().includes(search);

      const matchesFilter =
        activeFilter === 'All' || message.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [messages, searchTerm, activeFilter]);

  // Format MongoDB date
  const formatDate = date => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  // Update message status in MongoDB
  const updateMessageStatus = async (message, newStatus) => {
    try {
      setActionLoading(message._id);
      setError('');

      const response = await api.patch(
        `/messages/${message._id}/status`,
        { status: newStatus }
      );

      const updatedMessage = response.data.contactMessage;

      setMessages(previous =>
        previous.map(item =>
          item._id === message._id ? updatedMessage : item
        )
      );

      setSelectedMessage(previous =>
        previous?._id === message._id ? updatedMessage : previous
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to update message status.'
      );
    } finally {
      setActionLoading('');
    }
  };

  // Delete message from MongoDB
  const deleteMessage = async message => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this message?'
    );

    if (!confirmed) return;

    try {
      setActionLoading(message._id);
      setError('');

      await api.delete(`/messages/${message._id}`);

      setMessages(previous =>
        previous.filter(item => item._id !== message._id)
      );

      setSelectedMessage(previous =>
        previous?._id === message._id ? null : previous
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to delete message.'
      );
    } finally {
      setActionLoading('');
    }
  };

  // Open message and automatically mark it as read
  const openMessage = message => {
    setSelectedMessage(message);

    if (message.status !== 'Read') {
      updateMessageStatus(message, 'Read');
    }
  };

  return (
    <main className="messages-page">
      {/* Header */}
      <header className="messages-header">
        <div>
          <span className="messages-eyebrow">
            SKILLNOVA ADMINISTRATION
          </span>
          <h1>Contact Messages</h1>
          <p>View and manage messages submitted by website visitors.</p>
        </div>

        <Link to="/admin" className="messages-back-button">
          ← Back to Dashboard
        </Link>
      </header>

      {/* Statistics */}
      <section className="messages-stats">
        <div className="message-stat-card">
          <div className="message-stat-icon purple">✉️</div>
          <div>
            <p>Total Messages</p>
            <h2>{messages.length}</h2>
          </div>
        </div>

        <div className="message-stat-card">
          <div className="message-stat-icon orange">📩</div>
          <div>
            <p>Unread Messages</p>
            <h2>{unreadCount}</h2>
          </div>
        </div>

        <div className="message-stat-card">
          <div className="message-stat-icon green">✓</div>
          <div>
            <p>Read Messages</p>
            <h2>{readCount}</h2>
          </div>
        </div>
      </section>

      {/* Message Management */}
      <section className="messages-management">
        <div className="messages-section-heading">
          <div>
            <h2>Inbox</h2>
            <p>Messages received from your Contact page.</p>
          </div>

          <span className="messages-count">
            {filteredMessages.length} Messages
          </span>
        </div>

        {error && (
          <div className="messages-error">
            {error}
            <button onClick={fetchMessages}>Retry</button>
          </div>
        )}

        {/* Search and Filters */}
        <div className="messages-toolbar">
          <div className="messages-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search name, email or subject..."
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="messages-filters">
            {['All', 'Unread', 'Read'].map(filter => (
              <button
                key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Message List */}
        <div className="messages-list">
          {loading ? (
            <div className="messages-loading">
              <div className="messages-spinner"></div>
              <p>Loading messages...</p>
            </div>
          ) : (
            <>
              {filteredMessages.map(message => {
                const status = message.status || 'Unread';

                return (
                  <article
                    className={`message-item ${status.toLowerCase()}`}
                    key={message._id}
                  >
                    <div className="message-avatar">
                      {(message.name || 'U').charAt(0).toUpperCase()}
                    </div>

                    <div className="message-main">
                      <div className="message-top-row">
                        <div>
                          <h3>{message.name}</h3>
                          <span>{message.email}</span>
                        </div>

                        <span className="message-date">
                          {formatDate(message.createdAt)}
                        </span>
                      </div>

                      <h4>{message.subject}</h4>

                      <p className="message-preview">
                        {message.message}
                      </p>

                      <div className="message-bottom-row">
                        <span
                          className={`message-status ${status.toLowerCase()}`}
                        >
                          {status}
                        </span>

                        <div className="message-actions">
                          <button
                            className="message-view-button"
                            onClick={() => openMessage(message)}
                          >
                            View Message
                          </button>

                          <button
                            className="message-read-button"
                            disabled={actionLoading === message._id}
                            onClick={() =>
                              updateMessageStatus(
                                message,
                                status === 'Read' ? 'Unread' : 'Read'
                              )
                            }
                          >
                            {status === 'Read'
                              ? 'Mark Unread'
                              : 'Mark Read'}
                          </button>

                          <button
                            className="message-delete-button"
                            disabled={actionLoading === message._id}
                            onClick={() => deleteMessage(message)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {filteredMessages.length === 0 && (
                <div className="messages-empty">
                  <span>📭</span>
                  <h3>No messages found</h3>
                  <p>Try changing your search or filter.</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Message Details Modal */}
      {selectedMessage && (
        <div
          className="message-modal-overlay"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="message-modal"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="message-modal-close"
              onClick={() => setSelectedMessage(null)}
            >
              ✕
            </button>

            <span className="messages-eyebrow">
              MESSAGE DETAILS
            </span>

            <h2>{selectedMessage.subject}</h2>

            <div className="message-sender-details">
              <div className="message-modal-avatar">
                {(selectedMessage.name || 'U').charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>{selectedMessage.name}</strong>
                <p>{selectedMessage.email}</p>
              </div>
            </div>

            <div className="message-modal-meta">
              <span>
                Received: {formatDate(selectedMessage.createdAt)}
              </span>

              <span
                className={`message-status ${(selectedMessage.status || 'Unread').toLowerCase()}`}
              >
                {selectedMessage.status || 'Unread'}
              </span>
            </div>

            <div className="message-full-content">
              <h3>Message</h3>
              <p>{selectedMessage.message}</p>
            </div>

            <div className="message-modal-actions">
              <a
                href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                  `Re: ${selectedMessage.subject}`
                )}`}
                className="message-reply-button"
              >
                ✉️ Reply by Email
              </a>

              <button
                className="message-modal-delete"
                disabled={actionLoading === selectedMessage._id}
                onClick={() => deleteMessage(selectedMessage)}
              >
                Delete Message
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default AdminMessages;
