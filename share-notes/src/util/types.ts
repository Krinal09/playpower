export type NoteId = string

export type Note = {
	id: NoteId
	title: string
	html: string
	plainText: string
	pinned: boolean
	locked: boolean
	updatedAt: number
	meta?: {
		summary?: string
		tags?: string[]
	}
}


