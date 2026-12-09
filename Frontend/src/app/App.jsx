import './App.css'
import { Editor } from '@monaco-editor/react'
import { MonacoBinding } from 'y-monaco'
import { useEffect, useMemo, useState } from 'react'
import * as Y from 'yjs'
import { SocketIOProvider } from 'y-socket.io'

function App() {
  const [editor, setEditor] = useState(null)
  const ydoc = useMemo(() => new Y.Doc(), [])
  const yText = useMemo(() => ydoc.getText('monaco'), [ydoc])

  useEffect(() => {
    if (!editor) return

    const model = editor.getModel()
    if (!model) {
      throw new Error('Monaco editor mounted without a text model')
    }

    const provider = new SocketIOProvider('http://localhost:3000', 'monaco', ydoc, {
      autoConnect: true,
    })
    const binding = new MonacoBinding(yText, model, new Set([editor]), provider.awareness)

    return () => {
      binding.destroy()
      provider.destroy()
    }
  }, [editor, yText, ydoc])

  return (
    <main className="h-screen w-full bg-gray-950 flex gap-4 p-4">
      <aside className="h-full w-1/4 bg-amber-50 rounded-lg"></aside>
      <section className="w-3/4 bg-neutral-800 rounded-lg overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// some comment"
          theme="vs-dark"
          onMount={(mountedEditor) => setEditor(mountedEditor)}
        />
      </section>
    </main>
  )
}

export default App
