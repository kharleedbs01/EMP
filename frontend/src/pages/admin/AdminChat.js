import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

const AdminChat = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    const s = io(SOCKET_URL, { transports: ['websocket'] });
    s.on('connect', () => { s.emit('register', user._id); setConnected(true); });
    s.on('disconnect', () => setConnected(false));
    s.on('receiveMessage', (msg) => {
      setMessages(prev => {
        const exists = prev.some(m => m._id === msg._id);
        return exists ? prev : [...prev, msg];
      });
    });
    setSocket(s);

    // Load conversations
    api.get('/chat/conversations/list').then(({ data }) => setConversations(data)).catch(console.error);

    return () => s.disconnect();
  }, [user._id]);

  useEffect(() => {
    if (!selectedUser) return;
    setLoadingMsgs(true);
    api.get(`/chat/${selectedUser._id}`)
      .then(({ data }) => setMessages(data))
      .catch(console.error)
      .finally(() => setLoadingMsgs(false));
  }, [selectedUser]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !selectedUser) return;
    try {
      const { data: saved } = await api.post('/chat', { toUserId: selectedUser._id, message: input.trim() });
      socket?.emit('sendMessage', { toUserId: selectedUser._id, message: saved });
      setInput('');
      // Refresh conversations
      api.get('/chat/conversations/list').then(({ data }) => setConversations(data));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Chat Panel</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: connected ? 'var(--success)' : 'var(--gray-400)', display: 'inline-block' }} />
            <span style={{ fontSize: 13, color: 'var(--gray-500)' }}>{connected ? 'Online' : 'Connecting...'}</span>
          </div>
        </div>

        <div className="chat-container">
          {/* Conversations list */}
          <div className="chat-sidebar">
            <div style={{ padding: '16px', borderBottom: '1px solid var(--gray-200)', fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: 1 }}>
              Conversations ({conversations.length})
            </div>
            {conversations.length === 0 ? (
              <div style={{ padding: 20, textAlign: 'center', fontSize: 13, color: 'var(--gray-500)' }}>No conversations yet</div>
            ) : conversations.map(conv => (
              <div key={conv.user._id}
                onClick={() => setSelectedUser(conv.user)}
                style={{
                  padding: '14px 16px', cursor: 'pointer', borderBottom: '1px solid var(--gray-100)',
                  background: selectedUser?._id === conv.user._id ? 'var(--green-soft)' : 'transparent',
                  borderLeft: selectedUser?._id === conv.user._id ? '3px solid var(--green)' : '3px solid transparent',
                  transition: 'all 0.15s',
                }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg, var(--blue), var(--green))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                    {conv.user.name?.[0]?.toUpperCase()}
                  </div>
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{conv.user.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--gray-500)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {conv.lastMessage}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>
                      {new Date(conv.lastTime).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chat area */}
          <div className="chat-main">
            {selectedUser ? (
              <>
                <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--gray-200)', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, var(--blue), var(--green))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>
                    {selectedUser.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{selectedUser.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{selectedUser.email}</div>
                  </div>
                </div>

                <div className="chat-messages">
                  {loadingMsgs ? (
                    <div className="loading-center"><div className="spinner"></div></div>
                  ) : messages.length === 0 ? (
                    <div style={{ textAlign: 'center', color: 'var(--gray-500)', padding: 40 }}>
                      <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
                      <p style={{ fontSize: 14 }}>Start a conversation with {selectedUser.name}</p>
                    </div>
                  ) : messages.map((msg, i) => {
                    const isMine = (msg.fromUserId?._id || msg.fromUserId) === user._id;
                    return (
                      <div key={msg._id || i} style={{ display: 'flex', flexDirection: 'column', alignItems: isMine ? 'flex-end' : 'flex-start' }}>
                        <div className={`message-bubble ${isMine ? 'sent' : 'received'}`}>{msg.message}</div>
                        <div className="message-time">
                          {isMine ? 'You (Admin)' : selectedUser.name} · {new Date(msg.createdAt).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    );
                  })}
                  <div ref={bottomRef} />
                </div>

                <form className="chat-input-area" onSubmit={sendMessage}>
                  <input className="form-control" value={input} onChange={e => setInput(e.target.value)} placeholder={`Reply to ${selectedUser.name}...`} style={{ flex: 1 }} />
                  <button type="submit" className="btn btn-primary" disabled={!input.trim()}>Send →</button>
                </form>
              </>
            ) : (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: 'var(--gray-500)' }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>💬</div>
                <h3 style={{ fontSize: 18, color: 'var(--gray-700)', marginBottom: 8 }}>Select a Conversation</h3>
                <p style={{ fontSize: 14 }}>Choose a user from the left to start chatting</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminChat;
