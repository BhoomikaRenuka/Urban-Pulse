import React, { useState, useEffect, useRef } from 'react';
import { Form, Button, Card, ListGroup, Spinner } from 'react-bootstrap';
import { FaPaperPlane, FaUser, FaUserShield } from 'react-icons/fa';
import socketService from '../services/socketService';
import api from '../utils/api';
import { formatDistanceToNow } from 'date-fns';

const ChatRoom = ({ roomId, roomType, currentUser }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  // Create a default user if none is provided (for demo purposes)
  const chatUser = currentUser || {
    id: 'guest-user',
    name: 'Guest User',
    isAdmin: false
  };

  // Fetch previous messages when component mounts
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);

        // In a real app, this would fetch messages from the API
        // For now, we'll use mock data
        try {
          const response = await api.get(`/chat/${roomType}/${roomId}`);
          setMessages(response.data.data || []);
        } catch (error) {
          console.log('Using mock data instead of API call');

          // Mock data for initial messages
          const mockMessages = [
            {
              message: `Welcome to the ${roomType === 'green-space' ? 'Green Space' : roomType} chat room!`,
              user: {
                id: 'system',
                name: 'Urban Pulse',
                isAdmin: true
              },
              timestamp: new Date(Date.now() - 86400000) // 1 day ago
            },
            {
              message: "Hi everyone! I'm excited to join this community.",
              user: {
                id: 'user1',
                name: 'Jane Smith',
                isAdmin: false
              },
              timestamp: new Date(Date.now() - 3600000) // 1 hour ago
            },
            {
              message: "Welcome Jane! We're having a community cleanup this weekend. Hope you can join us!",
              user: {
                id: 'park-ranger',
                name: 'Park Ranger',
                isAdmin: true
              },
              timestamp: new Date(Date.now() - 3000000) // 50 minutes ago
            }
          ];

          setMessages(mockMessages);
        }
      } catch (error) {
        console.error('Error fetching messages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();

    // Join the room
    const roomIdentifier = `${roomType}-${roomId}`;
    socketService.joinGreenSpace(roomId);

    // Listen for new messages
    socketService.on('new-message', (message) => {
      setMessages(prevMessages => [...prevMessages, message]);
    });

    // Cleanup
    return () => {
      socketService.off('new-message');
    };
  }, [roomId, roomType]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    try {
      setSending(true);
      const roomIdentifier = `${roomType}-${roomId}`;

      // Send message through socket
      socketService.sendMessage(roomIdentifier, newMessage, {
        id: chatUser.id,
        name: chatUser.name,
        isAdmin: chatUser.isAdmin || chatUser.email?.includes('admin') || false
      });

      // Also save to database (wrapped in try/catch to handle API errors)
      try {
        await api.post(`/chat/${roomType}/${roomId}`, {
          message: newMessage,
          userId: chatUser.id,
          userName: chatUser.name
        });
      } catch (apiError) {
        console.log('API call failed, but message was sent via socket:', apiError);
        // We don't need to handle this error as the socket message was already sent
      }

      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  return (
    <Card className="chat-room border-0 shadow-sm">
      <Card.Header className="bg-light d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Community Chat</h5>
        <Badge bg="success" pill>{messages.length} messages</Badge>
      </Card.Header>

      <ListGroup variant="flush" className="chat-messages" style={{ height: '300px', overflowY: 'auto' }}>
        {loading ? (
          <div className="text-center p-4">
            <Spinner animation="border" variant="success" />
            <p className="mt-2">Loading messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center p-4 text-muted">
            <p>No messages yet. Be the first to start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <ListGroup.Item
              key={index}
              className={`border-0 py-2 ${msg.user?.id === chatUser.id ? 'bg-light' : ''}`}
            >
              <div className="d-flex">
                <div className="me-2">
                  {msg.user?.isAdmin ? (
                    <div className="bg-danger bg-opacity-10 rounded-circle p-1">
                      <FaUserShield className="text-danger" size={18} />
                    </div>
                  ) : (
                    <div className="bg-primary bg-opacity-10 rounded-circle p-1">
                      <FaUser className="text-primary" size={18} />
                    </div>
                  )}
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <strong className={msg.user?.isAdmin ? 'text-danger' : ''}>
                      {msg.user?.name || 'Anonymous'}
                      {msg.user?.isAdmin && ' (Admin)'}
                      {msg.user?.id === chatUser.id && ' (You)'}
                    </strong>
                    <small className="text-muted">
                      {msg.timestamp ? formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true }) : 'just now'}
                    </small>
                  </div>
                  <p className="mb-0">{msg.message}</p>
                </div>
              </div>
            </ListGroup.Item>
          ))
        )}
        <div ref={messagesEndRef} />
      </ListGroup>

      <Card.Footer className="bg-white border-top">
        <Form onSubmit={handleSubmit}>
          <div className="d-flex">
            <Form.Control
              type="text"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              disabled={sending}
              className="border-end-0 rounded-end-0"
              autoFocus
            />
            <Button
              variant="success"
              type="submit"
              className="rounded-start-0"
              disabled={sending || !newMessage.trim()}
            >
              {sending ? (
                <Spinner animation="border" size="sm" />
              ) : (
                <FaPaperPlane />
              )}
            </Button>
          </div>
          {!currentUser && (
            <div className="alert alert-info mt-2 py-2 small">
              <strong>Note:</strong> You are chatting as a guest. <a href="/login">Log in</a> for a personalized experience.
            </div>
          )}
        </Form>
      </Card.Footer>
    </Card>
  );
};

export default ChatRoom;
