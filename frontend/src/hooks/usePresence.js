import { useEffect, useState, useCallback } from 'react';
import useEditorStore from '../store/useEditorStore';

/**
 * Custom hook for managing collaborative presence via Yjs Awareness.
 * 
 * Sets the local user's awareness state (name, color) and
 * listens for changes from other collaborators.
 * 
 * @param {import('y-protocols/awareness').Awareness|null} awareness
 * @returns {{ collaborators, setLocalUser }}
 */
export default function usePresence(awareness) {
  const [collaborators, setCollaborators] = useState([]);
  const { username, userColor, setCollaborators: setStoreCollaborators } = useEditorStore();

  // Set local user awareness state
  const setLocalUser = useCallback((data = {}) => {
    if (!awareness) return;

    awareness.setLocalStateField('user', {
      name: data.name || username,
      color: data.color || userColor,
      ...data,
    });
  }, [awareness, username, userColor]);

  useEffect(() => {
    if (!awareness) return;

    // Set initial local state
    awareness.setLocalStateField('user', {
      name: username,
      color: userColor,
    });

    // Listen for awareness changes (other users connecting/disconnecting/updating)
    const handleChange = () => {
      const states = Array.from(awareness.getStates().entries());
      const users = states
        .filter(([clientId]) => clientId !== awareness.clientID)
        .map(([clientId, state]) => ({
          clientId,
          name: state.user?.name || `User-${clientId.toString().slice(0, 4)}`,
          color: state.user?.color || '#8B5CF6',
          cursor: state.user?.cursor || null,
        }))
        .filter((u) => u.name); // Filter out empty states

      setCollaborators(users);
      setStoreCollaborators(users);
    };

    awareness.on('change', handleChange);

    // Trigger initial state read
    handleChange();

    return () => {
      awareness.off('change', handleChange);
    };
  }, [awareness, username, userColor]);

  return { collaborators, setLocalUser };
}
