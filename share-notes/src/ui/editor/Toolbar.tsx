import React from 'react'

type Props = {
	onExec: (cmd: string, value?: string) => void
}

export const Toolbar: React.FC<Props> = ({ onExec }) => {
	return (
		<div className="toolbar">
			<button className="icon" onClick={() => onExec('bold')} title="Bold"><b>B</b></button>
			<button className="icon" onClick={() => onExec('italic')} title="Italic"><i>I</i></button>
			<button className="icon" onClick={() => onExec('underline')} title="Underline"><u>U</u></button>
			<div className="divider" />
			<button className="icon" onClick={() => onExec('justifyLeft')} title="Align left">⬅️</button>
			<button className="icon" onClick={() => onExec('justifyCenter')} title="Align center">↔️</button>
			<button className="icon" onClick={() => onExec('justifyRight')} title="Align right">➡️</button>
			<div className="divider" />
			<select className="select" onChange={e => onExec('fontSize', e.target.value)} defaultValue="3" title="Font size">
				<option value="1">Small</option>
				<option value="3">Normal</option>
				<option value="5">Large</option>
				<option value="7">Huge</option>
			</select>
		</div>
	)
}


