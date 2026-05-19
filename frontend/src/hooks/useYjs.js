import { useEffect, useRef, useState, useCallback } from 'react';
import * as Y from 'yjs';
import { SocketIOProvider } from 'y-socket.io';
import useEditorStore from '../store/useEditorStore';

/**
 * Custom hook for Yjs document and SocketIOProvider lifecycle.
 * 
 * Creates a Y.Doc, connects via SocketIOProvider to the backend,
 * and returns the shared Y.Text, awareness, and connection state.
 * 
 * @param {string} roomId - The room identifier for collaboration
 * @returns {{ ydoc, provider, yText, awareness, connected, synced }}
 */
export default function useYjs(roomId) {
  const ydocRef = useRef(null);
  const providerRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [synced, setSynced] = useState(false);

  const { setConnected: setStoreConnected, setSynced: setStoreSynced } = useEditorStore();

  useEffect(() => {
    if (!roomId) return;

    // Create Yjs document
    const ydoc = new Y.Doc();
    ydocRef.current = ydoc;

    // Connect to backend via SocketIOProvider
    // y-socket.io uses namespace pattern: /yjs|<roomName>
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';
    
    const provider = new SocketIOProvider(backendUrl, roomId, ydoc, {
      autoConnect: true,
      resyncInterval: 5000, // Re-sync every 5s as a safety net
    });
    providerRef.current = provider;

    // Connection status tracking
    provider.on('status', ({ status }) => {
      const isConnected = status === 'connected';
      setConnected(isConnected);
      setStoreConnected(isConnected);
    });

    // Sync status tracking (initial document loaded)
    provider.on('sync', (isSynced) => {
      setSynced(isSynced);
      setStoreSynced(isSynced);
    });

    // Cleanup on unmount or roomId change
    return () => {
      provider.disconnect();
      provider.destroy();
      ydoc.destroy();
      ydocRef.current = null;
      providerRef.current = null;
      setConnected(false);
      setSynced(false);
      setStoreConnected(false);
      setStoreSynced(false);
    };
  }, [roomId]);

  // Get the shared text type (stable reference)
  const getYText = useCallback(() => {
    return ydocRef.current?.getText('monaco');
  }, []);

  return {
    ydoc: ydocRef.current,
    provider: providerRef.current,
    yText: ydocRef.current?.getText('monaco') || null,
    awareness: providerRef.current?.awareness || null,
    connected,
    synced,
    getYText,
  };
}
