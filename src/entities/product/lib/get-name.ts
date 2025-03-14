export const getName = (name: string | null) => (name?.includes('|') ? name?.split('|')[1].split('(')[0] : name)
