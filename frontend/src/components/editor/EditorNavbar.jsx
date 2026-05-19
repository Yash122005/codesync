import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Copy, Check, Sun, Moon, Code2, ChevronDown,
  Wifi, WifiOff, Users, LogOut, PanelLeftClose, PanelLeft,
  Share2
} from 'lucide-react';
import useEditorStore from '../../store/useEditorStore';
import useRoom from '../../hooks/useRoom';
import { LANGUAGES } from '../../utils/languages';
import socket from '../../services/socket';

/**
 * EditorNavbar — Top navigation bar for the collaborative editor.
 * 
 * Features:
 * - Logo and room ID display
 * - Copy invite link button
 * - Language selector dropdown
 * - Theme toggle (dark/light)
 * - Connection status indicator
 * - Collaborator avatars
 * - Leave room button
 */
export default function EditorNavbar({ roomId }) {
  const [copied, setCopied] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const {
    language, theme, connected, collaborators,
    setLanguage, setTheme, sidebarOpen, toggleSidebar,
  } = useEditorStore();
  const { copyInviteLink, leaveRoom } = useRoom(roomId);

  const handleCopy = () => {
    copyInviteLink();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleThemeToggle = () => {
    setTheme(theme === 'vs-dark' ? 'vs-light' : 'vs-dark');
  };

  const handleLanguageChange = (langId) => {
    setLanguage(langId);
    setLangOpen(false);
    socket.emit('update-language', { roomId, language: langId });
  };

  return (
    <nav className="h-12 bg-surface-900/90 backdrop-blur-md border-b border-white/[0.06] flex items-center justify-between px-3 gap-2 select-none z-50">
      {/* Left Section */}
      <div className="flex items-center gap-2 min-w-0">
        {/* Sidebar Toggle */}
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors text-gray-400 hover:text-white"
          title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        >
          {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeft size={16} />}
        </button>

        {/* Logo */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
            <Code2 size={13} className="text-white" />
          </div>
          <span className="text-sm font-semibold text-white hidden sm:block">CodeSync</span>
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-1 hidden sm:block" />

        {/* Room ID */}
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-xs text-gray-500 hidden md:block">Room:</span>
          <code className="text-xs text-gray-300 bg-white/[0.04] px-2 py-0.5 rounded-md font-mono truncate max-w-[120px]">
            {roomId?.slice(0, 8)}...
          </code>
        </div>

        {/* Copy Invite */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-1 rounded-lg bg-primary-600/20 hover:bg-primary-600/30 text-primary-400 text-xs font-medium transition-colors"
          title="Copy invite link"
        >
          {copied ? <Check size={12} /> : <Share2 size={12} />}
          <span className="hidden sm:inline">{copied ? 'Copied!' : 'Invite'}</span>
        </motion.button>
      </div>

      {/* Center Section — Language Selector */}
      <div className="relative">
        <button
          onClick={() => setLangOpen(!langOpen)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg hover:bg-white/[0.06] transition-colors text-sm text-gray-300"
        >
          <Code2 size={13} className="text-primary-400" />
          <span className="hidden sm:inline">{LANGUAGES.find(l => l.id === language)?.label || language}</span>
          <ChevronDown size={12} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Language Dropdown */}
        {langOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-48 max-h-64 overflow-y-auto bg-surface-800 border border-white/10 rounded-xl shadow-2xl z-50 py-1"
            >
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => handleLanguageChange(lang.id)}
                  className={`w-full text-left px-3 py-1.5 text-sm transition-colors ${
                    lang.id === language
                      ? 'bg-primary-600/20 text-primary-400'
                      : 'text-gray-300 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="font-mono text-xs text-gray-500 mr-2">{lang.ext}</span>
                  {lang.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={handleThemeToggle}
          className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors text-gray-400 hover:text-white"
          title={theme === 'vs-dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'vs-dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Connection Status */}
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
          connected
            ? 'bg-green-500/10 text-green-400'
            : 'bg-red-500/10 text-red-400'
        }`}>
          {connected ? <Wifi size={11} /> : <WifiOff size={11} />}
          <span className="hidden md:inline">{connected ? 'Connected' : 'Disconnected'}</span>
        </div>

        {/* Collaborator Avatars */}
        <div className="flex items-center -space-x-1.5">
          {collaborators.slice(0, 4).map((user) => (
            <div
              key={user.clientId}
              className="w-6 h-6 rounded-full border-2 border-surface-900 flex items-center justify-center text-[9px] font-bold text-white"
              style={{ backgroundColor: user.color }}
              title={user.name}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
          ))}
          {collaborators.length > 4 && (
            <div className="w-6 h-6 rounded-full border-2 border-surface-900 bg-surface-700 flex items-center justify-center text-[9px] font-medium text-gray-300">
              +{collaborators.length - 4}
            </div>
          )}
          {collaborators.length > 0 && (
            <span className="text-xs text-gray-400 ml-2 hidden lg:inline">
              <Users size={11} className="inline mr-1" />
              {collaborators.length + 1}
            </span>
          )}
        </div>

        {/* Leave Room */}
        <button
          onClick={leaveRoom}
          className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors text-gray-400 hover:text-red-400"
          title="Leave room"
        >
          <LogOut size={15} />
        </button>
      </div>
    </nav>
  );
}
