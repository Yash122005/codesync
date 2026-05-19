import { useRef, useEffect, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { MonacoBinding } from 'y-monaco';
import useEditorStore from '../../store/useEditorStore';

/**
 * CollaborativeEditor — Monaco Editor with Yjs CRDT binding.
 * 
 * This is the core collaborative editing component. It:
 * 1. Renders a Monaco Editor via @monaco-editor/react
 * 2. On mount, creates a MonacoBinding linking Y.Text ↔ Monaco model
 * 3. Passes awareness for shared cursors and selections
 * 4. Supports dynamic language/theme/font/minimap changes from Zustand store
 * 
 * @param {{ yText: Y.Text, awareness: Awareness }} props
 */
export default function CollaborativeEditor({ yText, awareness }) {
  const editorRef = useRef(null);
  const bindingRef = useRef(null);

  const { language, theme, fontSize, minimap, wordWrap, lineNumbers } = useEditorStore();

  /** Handle Monaco editor mount — set up Yjs binding */
  const handleEditorDidMount = useCallback((editor, monaco) => {
    editorRef.current = editor;

    if (yText && editor) {
      // Create the MonacoBinding — bridges Y.Text ↔ Monaco model
      // The binding handles:
      //   - Local edits → Yjs updates → broadcast to peers
      //   - Remote Yjs updates → Monaco model changes
      //   - Awareness → remote cursor decorations
      const binding = new MonacoBinding(
        yText,
        editor.getModel(),
        new Set([editor]),
        awareness || undefined
      );
      bindingRef.current = binding;
    }

    // Focus the editor
    editor.focus();
  }, [yText, awareness]);

  // Cleanup binding on unmount
  useEffect(() => {
    return () => {
      if (bindingRef.current) {
        bindingRef.current.destroy();
        bindingRef.current = null;
      }
    };
  }, []);

  // Update editor language when store changes
  useEffect(() => {
    if (editorRef.current) {
      const model = editorRef.current.getModel();
      if (model) {
        // Monaco requires getting the editor instance to change language
        const monaco = window.monaco;
        if (monaco) {
          monaco.editor.setModelLanguage(model, language);
        }
      }
    }
  }, [language]);

  return (
    <div className="w-full h-full" id="collaborative-editor-container">
      <Editor
        height="100%"
        language={language}
        theme={theme}
        onMount={handleEditorDidMount}
        loading={
          <div className="flex items-center justify-center h-full bg-surface-900">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-gray-400 font-mono">Loading editor...</span>
            </div>
          </div>
        }
        options={{
          fontSize,
          fontFamily: "'JetBrains Mono', monospace",
          fontLigatures: true,
          minimap: { enabled: minimap },
          wordWrap,
          lineNumbers,
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          renderLineHighlight: 'all',
          renderWhitespace: 'selection',
          bracketPairColorization: { enabled: true },
          padding: { top: 16, bottom: 16 },
          automaticLayout: true,
          tabSize: 2,
          formatOnPaste: true,
          suggest: {
            showMethods: true,
            showFunctions: true,
            showVariables: true,
            showClasses: true,
          },
          scrollbar: {
            verticalScrollbarSize: 8,
            horizontalScrollbarSize: 8,
            verticalSliderSize: 8,
          },
        }}
      />
    </div>
  );
}
