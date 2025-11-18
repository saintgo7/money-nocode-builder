'use client';

import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './useAuth';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

interface User {
  id: string;
  name: string;
  color: string;
}

interface CursorPosition {
  x: number;
  y: number;
  file: string;
}

interface Message {
  userId: string;
  user: User;
  message: string;
  timestamp: Date;
}

interface UseCollaborationProps {
  projectId: string;
  enabled?: boolean;
}

export function useCollaboration({ projectId, enabled = true }: UseCollaborationProps) {
  const { user } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [users, setUsers] = useState<Map<string, User>>(new Map());
  const [cursors, setCursors] = useState<Map<string, CursorPosition>>(new Map());
  const [messages, setMessages] = useState<Message[]>([]);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!enabled || !user) return;

    // Generate random color for user
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];
    const userColor = colors[Math.floor(Math.random() * colors.length)];

    // Connect to WebSocket
    const newSocket = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    socketRef.current = newSocket;
    setSocket(newSocket);

    // Connection events
    newSocket.on('connect', () => {
      console.log('WebSocket connected');
      setIsConnected(true);

      // Join project room
      newSocket.emit('project:join', {
        projectId,
        user: {
          id: user.id,
          name: user.name || user.email,
          color: userColor,
        },
      });
    });

    newSocket.on('disconnect', () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
    });

    // User events
    newSocket.on('user:joined', ({ userId, user: newUser }: { userId: string; user: User }) => {
      console.log('User joined:', newUser.name);
      setUsers((prev) => new Map(prev).set(userId, newUser));
    });

    newSocket.on('user:left', ({ userId }: { userId: string }) => {
      console.log('User left:', userId);
      setUsers((prev) => {
        const next = new Map(prev);
        next.delete(userId);
        return next;
      });
      setCursors((prev) => {
        const next = new Map(prev);
        next.delete(userId);
        return next;
      });
    });

    newSocket.on('users:list', (usersList: Array<{ userId: string } & User>) => {
      const usersMap = new Map<string, User>();
      usersList.forEach(({ userId, ...userData }) => {
        usersMap.set(userId, userData);
      });
      setUsers(usersMap);
    });

    // Cursor events
    newSocket.on(
      'cursor:update',
      ({ userId, position }: { userId: string; position: CursorPosition }) => {
        setCursors((prev) => new Map(prev).set(userId, position));
      }
    );

    // File events
    newSocket.on(
      'file:changed',
      ({
        userId,
        filePath,
        content,
        cursorPosition,
      }: {
        userId: string;
        filePath: string;
        content: string;
        cursorPosition: number;
      }) => {
        // Handle file change from other users
        console.log('File changed by:', userId, filePath);
      }
    );

    newSocket.on('file:selected', ({ userId, filePath }: { userId: string; filePath: string }) => {
      console.log('File selected by:', userId, filePath);
    });

    // Chat events
    newSocket.on('chat:message', (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.emit('project:leave', { projectId });
        socketRef.current.disconnect();
      }
    };
  }, [projectId, enabled, user]);

  // Methods
  const updateCursor = (position: CursorPosition) => {
    if (socket && isConnected) {
      socket.emit('cursor:move', { projectId, position });
    }
  };

  const updateFile = (filePath: string, content: string, cursorPosition: number) => {
    if (socket && isConnected) {
      socket.emit('file:update', {
        projectId,
        filePath,
        content,
        cursorPosition,
      });
    }
  };

  const selectFile = (filePath: string) => {
    if (socket && isConnected) {
      socket.emit('file:select', { projectId, filePath });
    }
  };

  const sendMessage = (message: string) => {
    if (socket && isConnected) {
      socket.emit('chat:message', { projectId, message });
    }
  };

  return {
    isConnected,
    users: Array.from(users.entries()).map(([userId, userData]) => ({ userId, ...userData })),
    cursors: Array.from(cursors.entries()).map(([userId, position]) => ({
      userId,
      ...position,
    })),
    messages,
    updateCursor,
    updateFile,
    selectFile,
    sendMessage,
  };
}
