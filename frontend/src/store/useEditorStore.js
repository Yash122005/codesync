import { create } from 'zustand';

/**
 * Global editor store using Zustand.
 * Manages editor preferences, room state, and connection status.
 */
const useEditorStore = create((set, get) => ({
  // ── User ──────────────────────────────────────────────
  username: `User-${Math.random().toString(36).slice(2, 6)}`,
  userColor: generateUserColor(),
  setUsername: (username) => set({ username }),

  // ── Room ──────────────────────────────────────────────
  roomId: null,
  setRoomId: (roomId) => set({ roomId }),

  // ── Editor Preferences ────────────────────────────────
  language: 'javascript',
  theme: 'vs-dark',
  fontSize: 14,
  minimap: true,
  wordWrap: 'on',
  lineNumbers: 'on',

  setLanguage: (language) => set({ language }),
  setTheme: (theme) => set({ theme }),
  setFontSize: (fontSize) => set({ fontSize }),
  toggleMinimap: () => set((s) => ({ minimap: !s.minimap })),
  toggleWordWrap: () => set((s) => ({ wordWrap: s.wordWrap === 'on' ? 'off' : 'on' })),

  // ── Connection ────────────────────────────────────────
  connected: false,
  synced: false,
  setConnected: (connected) => set({ connected }),
  setSynced: (synced) => set({ synced }),

  // ── Collaborators ─────────────────────────────────────
  collaborators: [],
  setCollaborators: (collaborators) => set({ collaborators }),

  // ── Sidebar ───────────────────────────────────────────
  sidebarOpen: true,
  sidebarTab: 'participants', // 'participants' | 'settings' | 'files'
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarTab: (sidebarTab) => set({ sidebarTab }),
}));

/** Generate a random vibrant color for the user */
function generateUserColor() {
  const colors = [
    '#EF4444', '#F97316', '#F59E0B', '#22C55E',
    '#14B8A6', '#06B6D4', '#3B82F6', '#6366F1',
    '#8B5CF6', '#A855F7', '#EC4899', '#F43F5E',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

export default useEditorStore;
