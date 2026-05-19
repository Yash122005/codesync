import { Wifi, WifiOff, RefreshCw, Code2, Users } from 'lucide-react';
import useEditorStore from '../../store/useEditorStore';

/**
 * StatusBar — Bottom status bar for the editor page.
 * 
 * Displays:
 * - WebSocket connection state
 * - Sync status
 * - Active programming language
 * - Collaborator count
 * - Editor info
 */
export default function StatusBar() {
  const { connected, synced, language, collaborators, fontSize } = useEditorStore();

  return (
    <footer className="h-6 bg-surface-900/90 border-t border-white/[0.06] flex items-center justify-between px-3 text-[11px] select-none z-50">
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Connection */}
        <div className={`flex items-center gap-1 ${connected ? 'text-green-400' : 'text-red-400'}`}>
          {connected ? <Wifi size={10} /> : <WifiOff size={10} />}
          <span>{connected ? 'Connected' : 'Disconnected'}</span>
        </div>

        {/* Sync */}
        <div className={`flex items-center gap-1 ${synced ? 'text-blue-400' : 'text-yellow-400'}`}>
          <RefreshCw size={10} className={synced ? '' : 'animate-spin'} />
          <span>{synced ? 'Synced' : 'Syncing...'}</span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 text-gray-500">
        {/* Collaborators */}
        <div className="flex items-center gap-1">
          <Users size={10} />
          <span>{collaborators.length + 1} user{collaborators.length !== 0 ? 's' : ''}</span>
        </div>

        {/* Language */}
        <div className="flex items-center gap-1">
          <Code2 size={10} />
          <span className="capitalize">{language}</span>
        </div>

        {/* Font Size */}
        <span>Font: {fontSize}px</span>

        {/* Branding */}
        <span className="text-gray-600">CodeSync v1.0</span>
      </div>
    </footer>
  );
}
