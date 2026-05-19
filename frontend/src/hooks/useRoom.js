import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import socket from '../services/socket';
import useEditorStore from '../store/useEditorStore';

/**
 * Custom hook for room management.
 * Handles room creation, joining, leaving, and socket events.
 * 
 * @param {string} [roomId] - Current room ID (from URL params)
 * @returns {{ createRoom, joinRoom, leaveRoom, copyInviteLink }}
 */
export default function useRoom(roomId) {
  const navigate = useNavigate();
  const { username, userColor, setRoomId, setLanguage } = useEditorStore();

  // Connect socket and join room when roomId is available
  useEffect(() => {
    if (!roomId) return;

    // Connect the main socket (separate from YSocketIO provider)
    if (!socket.connected) {
      socket.connect();
    }

    // Join the room for presence events
    socket.emit('join-room', { roomId, username, color: userColor });
    setRoomId(roomId);

    // ── Socket event listeners ──────────────────────────
    const handleUserJoined = (user) => {
      toast.success(`${user.username} joined the room`, {
        icon: '👋',
      });
    };

    const handleUserLeft = ({ username: leftUser }) => {
      toast(`${leftUser} left the room`, {
        icon: '👤',
      });
    };

    const handleRoomState = ({ language, users }) => {
      if (language) setLanguage(language);
    };

    const handleLanguageChanged = ({ language }) => {
      setLanguage(language);
    };

    socket.on('user-joined', handleUserJoined);
    socket.on('user-left', handleUserLeft);
    socket.on('room-state', handleRoomState);
    socket.on('language-changed', handleLanguageChanged);

    // Cleanup on unmount
    return () => {
      socket.emit('leave-room', { roomId });
      socket.off('user-joined', handleUserJoined);
      socket.off('user-left', handleUserLeft);
      socket.off('room-state', handleRoomState);
      socket.off('language-changed', handleLanguageChanged);
    };
  }, [roomId, username, userColor]);

  /** Create a new room and navigate to it */
  const createRoom = useCallback(() => {
    const newRoomId = uuidv4();
    navigate(`/editor/${newRoomId}`);
    return newRoomId;
  }, [navigate]);

  /** Join an existing room by ID */
  const joinRoom = useCallback((targetRoomId) => {
    if (!targetRoomId?.trim()) {
      toast.error('Please enter a valid Room ID');
      return;
    }
    navigate(`/editor/${targetRoomId.trim()}`);
  }, [navigate]);

  /** Leave the current room */
  const leaveRoom = useCallback(() => {
    if (roomId) {
      socket.emit('leave-room', { roomId });
    }
    setRoomId(null);
    navigate('/');
  }, [roomId, navigate]);

  /** Copy the invite link to clipboard */
  const copyInviteLink = useCallback(() => {
    const url = `${window.location.origin}/editor/${roomId}`;
    navigator.clipboard.writeText(url).then(() => {
      toast.success('Invite link copied!');
    }).catch(() => {
      // Fallback for non-HTTPS environments
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      toast.success('Invite link copied!');
    });
  }, [roomId]);

  return { createRoom, joinRoom, leaveRoom, copyInviteLink };
}
