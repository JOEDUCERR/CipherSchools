import { useMemo, useState, useEffect, useCallback } from 'react'
import './App.css'
import { SandpackProvider, SandpackLayout, SandpackCodeEditor, SandpackPreview } from '@codesandbox/sandpack-react'
import { Sidebar } from './components/Sidebar'

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('cipherstudio-theme')
    return saved || 'dark'
  })

  const [projectId, setProjectId] = useState(() => {
    const fromHash = window.location.hash.replace('#', '').trim()
    return fromHash || 'cipherstudio-demo'
  })

  const [files, setFiles] = useState(() => ({
    '/App.jsx': `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div style={{ padding: 24 }}>
      <h1>CipherStudio React App</h1>
      <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>
      <p>Edit files in the editor to see live updates.</p>
    </div>
  )
}
`,
    '/main.jsx': `import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
`,
    '/index.html': `<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CipherStudio App</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`
  }))

  const [activeFile, setActiveFile] = useState('/App.jsx')

  // Load project by projectId from localStorage
  useEffect(() => {
    const key = `cipherstudio:${projectId}`
    const raw = localStorage.getItem(key)
    if (raw) {
      try {
        const stored = JSON.parse(raw)
        if (stored && stored.files && typeof stored.files === 'object') {
          setFiles(stored.files)
          if (stored.activeFile) setActiveFile(stored.activeFile)
        }
      } catch {}
    }
  }, [projectId])

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('cipherstudio-theme', theme)
  }, [theme])

  // Persist project changes
  useEffect(() => {
    const key = `cipherstudio:${projectId}`
    const data = { files, activeFile }
    localStorage.setItem(key, JSON.stringify(data))
  }, [files, activeFile, projectId])

  const createFile = useCallback(() => {
    const name = prompt('New file path (e.g. /New.jsx):', '/New.jsx')
    if (!name) return
    if (files[name]) return alert('File already exists')
    setFiles(prev => ({ ...prev, [name]: '' }))
    setActiveFile(name)
  }, [files])

  const deleteFile = useCallback((path) => {
    if (!confirm(`Delete ${path}?`)) return
    setFiles(prev => {
      const next = { ...prev }
      delete next[path]
      return next
    })
    if (activeFile === path) {
      const remaining = Object.keys(files).filter(p => p !== path)
      setActiveFile(remaining[0] || '/App.jsx')
    }
  }, [activeFile, files])

  const renameFile = useCallback((path) => {
    const nextPath = prompt('Rename to:', path)
    if (!nextPath || nextPath === path) return
    if (files[nextPath]) return alert('Target filename already exists')
    setFiles(prev => {
      const next = { ...prev }
      next[nextPath] = next[path]
      delete next[path]
      return next
    })
    if (activeFile === path) setActiveFile(nextPath)
  }, [activeFile, files])

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">CipherStudio</div>
        <div className="actions" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input
            value={projectId}
            onChange={(e) => setProjectId(e.target.value.trim() || 'untitled')}
            onBlur={() => {
              window.location.hash = projectId
            }}
            placeholder="projectId"
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              padding: '6px 8px',
              borderRadius: 6,
              width: 180
            }}
          />
          <button
            onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
            style={{ padding: '6px 10px' }}
            title="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            onClick={() => {
              const key = `cipherstudio:${projectId}`
              localStorage.setItem(key, JSON.stringify({ files, activeFile }))
              alert('Project saved')
            }}
            style={{ padding: '6px 10px' }}
          >Save</button>
          <button
            onClick={() => {
              const key = `cipherstudio:${projectId}`
              const raw = localStorage.getItem(key)
              if (!raw) return alert('No saved project found')
              try {
                const data = JSON.parse(raw)
                if (data.files) setFiles(data.files)
                if (data.activeFile) setActiveFile(data.activeFile)
              } catch {}
            }}
            style={{ padding: '6px 10px' }}
          >Load</button>
        </div>
      </header>

      <div className="app-body">
        <aside className="sidebar">
          <Sidebar
            files={files}
            activeFile={activeFile}
            onOpenFile={setActiveFile}
            onCreateFile={createFile}
            onDeleteFile={deleteFile}
            onRenameFile={renameFile}
          />
        </aside>

        <main className="workspace">
          <SandpackProvider
            template="react"
            files={files}
            customSetup={{ entry: '/main.jsx' }}
            options={{ recompileMode: 'delayed', recompileDelay: 400 }}
          >
            <SandpackLayout>
              <SandpackCodeEditor
                showLineNumbers
                showTabs
                wrapContent
                activeFile={activeFile}
                onChange={(code) => setFiles(prev => ({ ...prev, [activeFile]: code }))}
              />
              <SandpackPreview showOpenInCodeSandbox={false} showRefreshButton />
            </SandpackLayout>
          </SandpackProvider>
        </main>
      </div>
    </div>
  )
}

export default App
