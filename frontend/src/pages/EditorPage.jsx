import { useParams } from 'react-router-dom';
import EditorLayout from '../layouts/EditorLayout';
import CollaborativeEditor from '../components/editor/CollaborativeEditor';
import useYjs from '../hooks/useYjs';
import usePresence from '../hooks/usePresence';
import useRoom from '../hooks/useRoom';

/**
 * EditorPage — Main collaborative editor page.
 * Route: /editor/:roomId
 * 
 * Orchestrates:
 * - Yjs document + SocketIOProvider (useYjs)
 * - Awareness/presence (usePresence)
 * - Room lifecycle (useRoom)
 * - IDE layout (EditorLayout)
 * - Monaco editor with CRDT binding (CollaborativeEditor)
 */
export default function EditorPage() {
  const { roomId } = useParams();
  const { yText, awareness, connected, synced } = useYjs(roomId);
  const { collaborators } = usePresence(awareness);

  // useRoom handles socket join/leave and event listeners
  useRoom(roomId);

  return (
    <EditorLayout roomId={roomId} collaborators={collaborators}>
      {yText ? (
        <CollaborativeEditor yText={yText} awareness={awareness} />
      ) : (
        <div className="flex items-center justify-center h-full bg-surface-950">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-400 font-mono">Connecting to room...</p>
            <p className="text-xs text-gray-600">{roomId}</p>
          </div>
        </div>
      )}
    </EditorLayout>
  );
}
