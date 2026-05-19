import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Settings, FolderTree, MessageSquare,
  Minus, Plus, Map, WrapText, Hash, ChevronRight,
  Sparkles, Terminal, Github, Mic, PenTool,
} from 'lucide-react';
import useEditorStore from '../../store/useEditorStore';

/**
 * Sidebar — Left sidebar panel for the collaborative editor.
 * 
 * Tabs:
 * - Participants: connected users list
 * - Files: mock file explorer (future integration)
 * - Settings: editor preferences
 */
export default function Sidebar({ collaborators = [] }) {
  const {
    sidebarOpen, sidebarTab, setSidebarTab,
    fontSize, minimap, wordWrap, lineNumbers, username,
    setFontSize, toggleMinimap, toggleWordWrap, userColor,
  } = useEditorStore();

  if (!sidebarOpen) return null;

  const tabs = [
    { id: 'participants', icon: Users, label: 'People' },
    { id: 'files', icon: FolderTree, label: 'Files' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 260, opacity: 1 }}
        exit={{ width: 0, opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="h-full bg-surface-900/80 border-r border-white/[0.06] flex flex-col shrink-0 overflow-hidden"
      >
        {/* Tab Buttons */}
        <div className="flex border-b border-white/[0.06]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSidebarTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors ${
                sidebarTab === tab.id
                  ? 'text-primary-400 border-b-2 border-primary-500 bg-primary-500/5'
                  : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.03]'
              }`}
            >
              <tab.icon size={13} />
              <span className="hidden xl:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-3">
          {sidebarTab === 'participants' && (
            <ParticipantsPanel collaborators={collaborators} username={username} userColor={userColor} />
          )}
          {sidebarTab === 'files' && <FilesPanel />}
          {sidebarTab === 'settings' && (
            <SettingsPanel
              fontSize={fontSize}
              minimap={minimap}
              wordWrap={wordWrap}
              lineNumbers={lineNumbers}
              setFontSize={setFontSize}
              toggleMinimap={toggleMinimap}
              toggleWordWrap={toggleWordWrap}
            />
          )}
        </div>

        {/* Future Integrations */}
        <div className="border-t border-white/[0.06] p-3 space-y-1">
          <p className="text-[10px] text-gray-600 uppercase tracking-wider font-semibold mb-2">Coming Soon</p>
          {[
            { icon: MessageSquare, label: 'Chat' },
            { icon: Terminal, label: 'Terminal' },
            { icon: Sparkles, label: 'AI Copilot' },
            { icon: Mic, label: 'Voice' },
            { icon: PenTool, label: 'Whiteboard' },
            { icon: Github, label: 'GitHub' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-gray-600 text-xs cursor-not-allowed"
            >
              <item.icon size={12} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}

/** Participants tab content */
function ParticipantsPanel({ collaborators, username, userColor }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Online — {collaborators.length + 1}
      </h3>

      {/* Current user */}
      <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.03]">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
          style={{ backgroundColor: userColor }}
        >
          {username.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm text-white font-medium truncate">{username}</p>
          <p className="text-[10px] text-primary-400">You</p>
        </div>
        <div className="ml-auto w-2 h-2 rounded-full bg-green-400 shrink-0" />
      </div>

      {/* Remote collaborators */}
      {collaborators.map((user) => (
        <motion.div
          key={user.clientId}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white/[0.03] transition-colors"
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
            style={{ backgroundColor: user.color }}
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm text-gray-200 truncate">{user.name}</p>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <span className="text-[10px] text-gray-500">Active</span>
            </div>
          </div>
        </motion.div>
      ))}

      {collaborators.length === 0 && (
        <p className="text-xs text-gray-600 text-center py-4">
          Share the invite link to collaborate!
        </p>
      )}
    </div>
  );
}

/** Files tab content (mock) */
function FilesPanel() {
  const mockFiles = [
    { name: 'index.js', icon: '📄' },
    { name: 'styles.css', icon: '🎨' },
    { name: 'utils.js', icon: '🔧' },
    { name: 'README.md', icon: '📖' },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Files
      </h3>
      <div className="space-y-0.5">
        {mockFiles.map((file) => (
          <div
            key={file.name}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer text-sm text-gray-300"
          >
            <span className="text-xs">{file.icon}</span>
            <span className="font-mono text-xs">{file.name}</span>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-gray-600 mt-4 text-center">
        Multi-file support coming soon
      </p>
    </div>
  );
}

/** Settings tab content */
function SettingsPanel({ fontSize, minimap, wordWrap, lineNumbers, setFontSize, toggleMinimap, toggleWordWrap }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Editor Settings
      </h3>

      {/* Font Size */}
      <div className="space-y-1.5">
        <label className="text-xs text-gray-400">Font Size</label>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFontSize(Math.max(10, fontSize - 1))}
            className="p-1 rounded-md bg-white/[0.06] hover:bg-white/10 text-gray-300 transition-colors"
          >
            <Minus size={12} />
          </button>
          <span className="text-sm text-white font-mono w-8 text-center">{fontSize}</span>
          <button
            onClick={() => setFontSize(Math.min(24, fontSize + 1))}
            className="p-1 rounded-md bg-white/[0.06] hover:bg-white/10 text-gray-300 transition-colors"
          >
            <Plus size={12} />
          </button>
        </div>
      </div>

      {/* Toggle Settings */}
      {[
        { label: 'Minimap', icon: Map, value: minimap, toggle: toggleMinimap },
        { label: 'Word Wrap', icon: WrapText, value: wordWrap === 'on', toggle: toggleWordWrap },
      ].map((setting) => (
        <div key={setting.label} className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <setting.icon size={13} />
            <span>{setting.label}</span>
          </div>
          <button
            onClick={setting.toggle}
            className={`w-8 h-4.5 rounded-full transition-colors relative ${
              setting.value ? 'bg-primary-600' : 'bg-white/10'
            }`}
          >
            <div
              className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white shadow transition-transform ${
                setting.value ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      ))}
    </div>
  );
}
