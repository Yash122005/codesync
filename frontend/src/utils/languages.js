/**
 * Supported programming languages for the Monaco editor.
 * Each entry includes the Monaco language ID, display label, and file extension.
 */
export const LANGUAGES = [
  { id: 'javascript', label: 'JavaScript', ext: '.js' },
  { id: 'typescript', label: 'TypeScript', ext: '.ts' },
  { id: 'python', label: 'Python', ext: '.py' },
  { id: 'java', label: 'Java', ext: '.java' },
  { id: 'cpp', label: 'C++', ext: '.cpp' },
  { id: 'c', label: 'C', ext: '.c' },
  { id: 'csharp', label: 'C#', ext: '.cs' },
  { id: 'go', label: 'Go', ext: '.go' },
  { id: 'rust', label: 'Rust', ext: '.rs' },
  { id: 'html', label: 'HTML', ext: '.html' },
  { id: 'css', label: 'CSS', ext: '.css' },
  { id: 'json', label: 'JSON', ext: '.json' },
  { id: 'markdown', label: 'Markdown', ext: '.md' },
  { id: 'sql', label: 'SQL', ext: '.sql' },
  { id: 'shell', label: 'Shell', ext: '.sh' },
  { id: 'yaml', label: 'YAML', ext: '.yml' },
  { id: 'xml', label: 'XML', ext: '.xml' },
  { id: 'php', label: 'PHP', ext: '.php' },
  { id: 'ruby', label: 'Ruby', ext: '.rb' },
  { id: 'swift', label: 'Swift', ext: '.swift' },
  { id: 'kotlin', label: 'Kotlin', ext: '.kt' },
  { id: 'dart', label: 'Dart', ext: '.dart' },
];

/**
 * Get language object by its ID.
 * @param {string} id - Language ID (e.g., 'javascript')
 * @returns {object|undefined} Language object
 */
export function getLanguageById(id) {
  return LANGUAGES.find((lang) => lang.id === id);
}
