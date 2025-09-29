import React, { useEffect, useRef, useState } from 'react'
import { extractPlainTextFromHtml } from '../../util/noteUtils'
import { Toolbar } from './Toolbar'

export const Editor = ({ note, onChange }) => {
	const editableRef = useRef(null)
	const [title, setTitle] = useState(note.title)

	useEffect(() => {
		setTitle(note.title)
		if (editableRef.current && editableRef.current.innerHTML !== note.html) {
			editableRef.current.innerHTML = note.html || ''
		}
	}, [note.id])

	function exec(cmd, value) {
		document.execCommand(cmd, false, value)
		editableRef.current?.focus()
		persist()
	}

	function persist() {
		const html = editableRef.current?.innerHTML || ''
		const updated = {
			...note,
			title,
			html,
			plainText: extractPlainTextFromHtml(html),
			updatedAt: Date.now(),
		}
		onChange(updated)
	}

	const onInput = () => persist()

	return (
		<div className="editor">
			<input className="title" placeholder="Title" value={title} onChange={e => { setTitle(e.target.value); }} onBlur={persist} />
			<Toolbar onExec={exec} />
			<div
				ref={editableRef}
				className="editable"
				contentEditable
				suppressContentEditableWarning
				onInput={onInput}
			/>
		</div>
	)
}


