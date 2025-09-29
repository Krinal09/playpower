import React, { useMemo, useState } from 'react'
import { NotesPanel } from './NotesPanel'
import { Editor } from './editor/Editor'
import { useLocalStore } from '../util/useLocalStore'
import type { Note, NoteId } from '../util/types'
import { createEmptyNote } from '../util/noteUtils'

export const App: React.FC = () => {
	const [notes, setNotes] = useLocalStore<Note[]>('pp-notes', [])
	const [selectedId, setSelectedId] = useState<NoteId | null>(null)

	const selectedNote = useMemo(() => notes.find(n => n.id === selectedId) || null, [notes, selectedId])

	function handleCreate() {
		const newNote = createEmptyNote()
		setNotes(prev => [newNote, ...prev])
		setSelectedId(newNote.id)
	}

	function handleDelete(id: NoteId) {
		setNotes(prev => prev.filter(n => n.id !== id))
		if (selectedId === id) setSelectedId(null)
	}

	function handleUpdate(updated: Note) {
		setNotes(prev => prev.map(n => (n.id === updated.id ? updated : n)))
	}

	function handlePin(id: NoteId) {
		setNotes(prev => prev.map(n => (n.id === id ? { ...n, pinned: !n.pinned, updatedAt: Date.now() } : n)).sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt))
	}

	return (
		<div className="shell">
			<header className="topbar">
				<div className="brand">Shareable Notes</div>
				<div className="top-actions">
					<button className="primary" onClick={handleCreate}>+ New note</button>
				</div>
			</header>
			<div className="app-root">
				<NotesPanel
					notes={notes}
					selectedId={selectedId}
					onSelect={setSelectedId}
					onCreate={handleCreate}
					onDelete={handleDelete}
					onPin={handlePin}
				/>
				<main className="editor-area">
					{selectedNote ? (
						<Editor note={selectedNote} onChange={handleUpdate} />
					) : (
						<div className="empty-state">Create or select a note to start.</div>
					)}
				</main>
			</div>
		</div>
	)
}