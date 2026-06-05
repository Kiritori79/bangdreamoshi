export interface Member {
  name: string
  image: string
}

export interface Band {
  id: string
  name: string
  logo: string
  members: Member[]
}

export type Selections = Record<string, string | null>
