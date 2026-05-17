import { useEffect } from 'react'

export default function useKeyboardShortcuts(actions: { openCommand?: () => void, focusSearch?: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const mod = e.ctrlKey || e.metaKey
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        actions.openCommand && actions.openCommand()
      }
      if (e.key === '/') {
        e.preventDefault()
        actions.focusSearch && actions.focusSearch()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [actions])
}
