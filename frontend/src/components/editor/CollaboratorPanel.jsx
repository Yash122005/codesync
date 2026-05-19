import { motion, AnimatePresence } from 'framer-motion';
import useEditorStore from '../../store/useEditorStore';

/**
 * CollaboratorPanel — Right-side panel showing connected users.
 * 
 * Displays:
 * - User avatars with colors
 * - Usernames
 * - Online status indicators
 * - Cursor color reference
 */
export default function CollaboratorPanel({ collaborators = [] }) {
  const { username, userColor } = useEditorStore();
  const allUsers = [
    { clientId: 'local', name: username, color: userColor, isLocal: true },
    ...collaborators,
  ];

  if (collaborators.length === 0) return null;

  return (
    <motion.aside
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: 200, opacity: 1 }}
      exit={{ width: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="h-full bg-surface-900/60 border-l border-white/[0.06] shrink-0 overflow-hidden"
    >
      <div className="p-3">
        <h3 className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Collaborators
        </h3>

        <div className="space-y-2">
          <AnimatePresence>
            {allUsers.map((user) => (
              <motion.div
                key={user.clientId}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center gap-2 p-1.5 rounded-lg"
              >
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ backgroundColor: user.color }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-surface-900" />
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-gray-200 truncate font-medium">
                    {user.name}
                    {user.isLocal && (
                      <span className="text-primary-400 ml-1">(you)</span>
                    )}
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <div
                      className="w-2 h-2 rounded-sm"
                      style={{ backgroundColor: user.color }}
                    />
                    <span className="text-[9px] text-gray-500">cursor color</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}
