import { v4 as uuidv4 } from 'uuid'
import type { Note } from './types'

export function createEmptyNote(): Note {
	return {
		id: uuidv4(),
		title: '',
		html: '',
		plainText: '',
		pinned: false,
		locked: false,
		updatedAt: Date.now(),
		meta: {},
	}
}

export function extractPlainTextFromHtml(html: string): string {
	const div = document.createElement('div')
	div.innerHTML = html
	return div.textContent || div.innerText || ''
}


