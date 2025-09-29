import { v4 as uuidv4 } from 'uuid'

export function createEmptyNote() {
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

export function extractPlainTextFromHtml(html) {
	const div = document.createElement('div')
	div.innerHTML = html
	return div.textContent || div.innerText || ''
}


