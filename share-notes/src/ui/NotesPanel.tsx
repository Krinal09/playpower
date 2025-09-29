import React, { useMemo, useState } from 'react'
import type { Note, NoteId } from '../util/types'

type Props = {
	notes: Note[]
	selectedId: NoteId | null
	onSelect: (id: NoteId) => void
	onCreate: () => void
	onDelete: (id: NoteId) => void
	onPin: (id: NoteId) => void
}

export const NotesPanel: React.FC<Props> = ({ notes, selectedId, onSelect, onCreate, onDelete, onPin }) => {
	const [query, setQuery] = useState('')

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase()
		if (!q) return notes
		return notes.filter(n => (n.title || '').toLowerCase().includes(q) || (n.plainText || '').toLowerCase().includes(q))
	}, [notes, query])

	return (
		<aside className="panel">
			<div className="panel-header">
				<div className="search">
					<span>🔎</span>
					<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search notes" />
				</div>
				{/* New note button removed to avoid duplication; use topbar button */}
			</div>
			<ul className="note-list">
				{filtered.map(n => (
					<li key={n.id} className={`note-item ${selectedId === n.id ? 'selected' : ''}`} onClick={() => onSelect(n.id)}>
						<div className="row">
							<span className="title">{n.title || 'Untitled'}</span>
							<div className="actions" onClick={e => e.stopPropagation()}>
								<button aria-label="Pin" title="Pin" className={`icon pin ${n.pinned ? 'active' : ''}`} onClick={() => onPin(n.id)}>📌</button>
								<button aria-label="Delete" title="Delete" className="icon del" onClick={() => onDelete(n.id)}>🗑️</button>
							</div>
						</div>
						<div className="snippet">{n.plainText?.slice(0, 80)}</div>
					</li>
				))}
			</ul>
		</aside>
	)
}


