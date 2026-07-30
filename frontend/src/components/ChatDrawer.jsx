import React, { useState, useEffect, useContext, useRef } from 'react';
import { X, Send, User } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { fetchChatMessages, sendChatMessage } from '../services/api';
import './ChatDrawer.css';

const ChatDrawer = ({ targetUser, onClose }) => {
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (targetUser && targetUser.id) {
      loadMessages();
      const interval = setInterval(loadMessages, 3000); // Auto-poll messages every 3s
      return () => clearInterval(interval);
    }
  }, [targetUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadMessages = async () => {
    const data = await fetchChatMessages(targetUser.id);
    setMessages(data || []);
    setLoading(false);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || !user) return;
    const msg = inputText;
    setInputText('');
    try {
      await sendChatMessage(targetUser.id, msg);
      loadMessages();
    } catch (err) {
      console.error("Failed to send message", err);
    }
  };

  if (!targetUser) return null;

  return (
    <div className="chat-drawer-overlay">
      <div className="chat-drawer glass-panel animate-fade-in">
        {/* Drawer Header */}
        <div className="chat-header">
          <div className="chat-user">
            <div className="chat-avatar">{(targetUser.name || 'U').charAt(0).toUpperCase()}</div>
            <div>
              <strong>{targetUser.name || 'Traveler'}</strong>
              <span className="chat-status">Direct Messaging</span>
            </div>
          </div>
          <button className="chat-close-btn" onClick={onClose}><X size={18} /></button>
        </div>

        {/* Messages Body */}
        <div className="chat-body">
          {loading ? (
            <div className="chat-loading">Loading chat history...</div>
          ) : messages.length === 0 ? (
            <div className="chat-empty">Say hello to {targetUser.name}! Start a travel conversation.</div>
          ) : (
            messages.map((msg, idx) => {
              const isMine = msg.senderId === user.id;
              return (
                <div key={msg.id || idx} className={`chat-bubble ${isMine ? 'mine' : 'theirs'}`}>
                  <p>{msg.message}</p>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Footer */}
        <form onSubmit={handleSend} className="chat-footer">
          <input
            type="text"
            placeholder="Type a message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button type="submit">
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatDrawer;
