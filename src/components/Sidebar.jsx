export function Sidebar({ files, activeFile, onOpenFile, onCreateFile, onDeleteFile, onRenameFile }) {
  const fileEntries = Object.keys(files).sort()
  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ fontSize: 11, opacity: 0.6, fontWeight: 600, letterSpacing: 1 }}>FILES</div>
        <button onClick={onCreateFile} style={{ 
          fontSize: 11, 
          padding: '4px 8px',
          background: 'rgba(102, 126, 234, 0.2)',
          border: '1px solid rgba(102, 126, 234, 0.3)',
          color: 'var(--text)',
          borderRadius: 4,
          cursor: 'pointer',
          fontWeight: 500
        }}>+ New</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13 }}>
        {fileEntries.map((path) => {
          const isActive = path === activeFile
          return (
            <li 
              key={path} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                padding: '6px 8px', 
                marginBottom: 2,
                borderRadius: 6, 
                background: isActive ? 'rgba(102, 126, 234, 0.15)' : 'transparent', 
                borderLeft: isActive ? '3px solid #667eea' : '3px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent'
              }}
            >
              <div 
                onClick={() => onOpenFile(path)} 
                style={{ 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap',
                  flex: 1,
                  color: isActive ? '#fff' : 'var(--text)',
                  fontWeight: isActive ? 500 : 400
                }}
                title={path}
              >
                {path.replace(/^\//, '')}
              </div>
              <div style={{ display: 'flex', gap: 2, opacity: 0 }}>
                <button 
                  onClick={(e) => { e.stopPropagation(); onRenameFile(path) }} 
                  title="Rename" 
                  style={{ 
                    fontSize: 11, 
                    padding: '3px 6px',
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    borderRadius: 3,
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  Ren
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDeleteFile(path) }} 
                  title="Delete" 
                  style={{ 
                    fontSize: 11, 
                    padding: '3px 6px',
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    color: '#ff6b6b',
                    borderRadius: 3,
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,107,107,0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  Del
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}


