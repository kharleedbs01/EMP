import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

const UserChat = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [admins, setAdmins] = useState([]);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const bottomRef = useRef(null);

  // Init socket
  useEffect(() => {
    const s = io(SOCKET_URL, { transports: ['websocket'] });
    s.on('connect', () => {
      s.emit('register', user._id);
      setConnected(true);
    });
    s.on('disconnect', () => setConnected(false));
    s.on('receiveMessage', (msg) => {
      setMessages(prev => {
        const exists = prev.some(m => m._id === msg._id);
        return exists ? prev : [...prev, msg];
      });
    });
    setSocket(s);
    return () => s.disconnect();
  }, [user._id]);

  // Load admins
  useEffect(() => {
    api.get('/users/admins').then(({ data }) => {
      setAdmins(data);
      if (data.length > 0) setSelectedAdmin(data[0]);
    });
  }, []);

  // Load chat history
  useEffect(() => {
    if (!selectedAdmin) return;
    setLoading(true);
    api.get(`/chat/${selectedAdmin._id}`)
      .then(({ data }) => setMessages(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedAdmin]);

  // Scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !selectedAdmin) return;
    try {
      const { data: saved } = await api.post('/chat', {
        toUserId: selectedAdmin._id,
        message: input.trim(),
      });
      socket?.emit('sendMessage', { toUserId: selectedAdmin._id, message: saved });
      setInput('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Chat with Admin</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: connected ? 'var(--success)' : 'var(--gray-400)', display: 'inline-block' }} />
            <span style={{ fontSize: 13, color: 'var(--gray-500)' }}>{connected ? 'Connected' : 'Connecting...'}</span>
          </div>
        </div>

        <div className="chat-container">
          {/* Admin list */}
          <div className="chat-sidebar">
            <div style={{ padding: '16px', borderBottom: '1px solid var(--gray-200)', fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: 1 }}>
              Admin Team
            </div>
            {admins.map(admin => (
              <div key={admin._id}
                onClick={() => setSelectedAdmin(admin)}
                style={{
                  padding: '14px 16px', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'center',
                  background: selectedAdmin?._id === admin._id ? 'var(--green-soft)' : 'transparent',
                  borderLeft: selectedAdmin?._id === admin._id ? '3px solid var(--green)' : '3px solid transparent',
                  transition: 'all 0.15s',
                }}>
                <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg, var(--green), var(--blue))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 15 }}>
                  {admin.name?.[0]?.toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-800)' }}>{admin.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--success)' }}>● Admin</div>
                </div>
              </div>
            ))}
            {admins.length === 0 && (
              <div style={{ padding: 20, fontSize: 13, color: 'var(--gray-500)', textAlign: 'center' }}>No admins available</div>
            )}
          </div>

          {/* Chat area */}
          <div className="chat-main">
            {/* Chat header */}
            {selectedAdmin && (
              <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--gray-200)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, var(--green), var(--blue))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>
                  {selectedAdmin.name?.[0]?.toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{selectedAdmin.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>EmpowerHub Admin</div>
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="chat-messages">
              {loading ? (
                <div className="loading-center" style={{ minHeight: 200 }}><div className="spinner"></div></div>
              ) : messages.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--gray-500)', padding: '40px 20px' }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
                  <p style={{ fontSize: 14 }}>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map((msg, i) => {
                  const isMine = (msg.fromUserId?._id || msg.fromUserId) === user._id;
                  return (
                    <div key={msg._id || i} style={{ display: 'flex', flexDirection: 'column', alignItems: isMine ? 'flex-end' : 'flex-start' }}>
                      <div className={`message-bubble ${isMine ? 'sent' : 'received'}`}>
                        {msg.message}
                      </div>
                      <div className="message-time">
                        {isMine ? 'You' : msg.fromUserId?.name || 'Admin'} · {new Date(msg.createdAt).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form className="chat-input-area" onSubmit={sendMessage}>
              <input
                className="form-control"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={selectedAdmin ? `Message ${selectedAdmin.name}...` : 'Select an admin to chat'}
                disabled={!selectedAdmin}
                style={{ flex: 1 }}
              />
              <button type="submit" className="btn btn-primary" disabled={!input.trim() || !selectedAdmin}>
                Send →
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserChat;
