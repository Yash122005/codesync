import EditorNavbar from '../components/editor/EditorNavbar';
import Sidebar from '../components/editor/Sidebar';
import StatusBar from '../components/editor/StatusBar';
import CollaboratorPanel from '../components/editor/CollaboratorPanel';

/**
 * EditorLayout — Full IDE layout wrapper.
 */
export default function EditorLayout({ roomId, collaborators, children }) {
  return (
    <div className="h-screen w-screen flex flex-col bg-surface-950 overflow-hidden">
      <EditorNavbar roomId={roomId} />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar collaborators={collaborators} />
        <main className="flex-1 overflow-hidden">{children}</main>
        <CollaboratorPanel collaborators={collaborators} />
      </div>
      <StatusBar />
    </div>
  );
}
