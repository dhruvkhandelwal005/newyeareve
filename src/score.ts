import {
  DETAIL_WORDS,
  RESOLUTION_CATEGORIES,
  SCORE_BANDS,
  UNUSUAL_WORDS,
} from './constants'

export interface ResolutionScore {
  score: number
  title: string
  roast: string
  difficulty: number
  februaryChance: number
}

const tokenize = (text: string): string[] => text.toLowerCase().match(/[a-z0-9]+/g) ?? []

const containsWholeTerm = (tokens: string[], term: string): boolean => {
  const phrase = tokenize(term)
  if (phrase.length === 0) return false
  return tokens.some((_, index) => phrase.every((word, offset) => tokens[index + offset] === word))
}

const hashText = (text: string): number => {
  let hash = 2166136261
  for (const character of text.toLowerCase().trim()) {
    hash ^= character.charCodeAt(0)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export const rateResolution = (text: string): ResolutionScore => {
  const normalized = text.trim().toLowerCase()
  const tokens = tokenize(normalized)
  const matchedCategories = RESOLUTION_CATEGORIES.filter((category) =>
    category.terms.some((term) => containsWholeTerm(tokens, term)),
  )
  const baseScore = matchedCategories.length > 0
    ? Math.min(...matchedCategories.map((category) => category.score))
    : 70
  const unusualMatches = UNUSUAL_WORDS.filter((word) => containsWholeTerm(tokens, word)).length
  const detailMatches = DETAIL_WORDS.filter((word) => containsWholeTerm(tokens, word)).length
  const numberBonus = /\d/.test(normalized) ? 7 : 0
  const specificityBonus = Math.min(12, Math.max(0, tokens.length - 3) * 2)
  const uniquenessBonus = Math.min(16, unusualMatches * 8 + detailMatches * 2)
  const hashOffset = (hashText(normalized) % 9) - 4
  const score = Math.max(1, Math.min(100, baseScore + numberBonus + specificityBonus + uniquenessBonus + hashOffset))
  const band = SCORE_BANDS.find((entry) => score >= entry.min && score <= entry.max) ?? SCORE_BANDS[SCORE_BANDS.length - 1]
  const choice = hashText(`${normalized}:title`)
  const roastChoice = hashText(`${normalized}:roast`)

  return {
    score,
    title: band.titles[choice % band.titles.length],
    roast: band.roasts[roastChoice % band.roasts.length],
    difficulty: Math.min(98, Math.max(15, Math.round(28 + tokens.length * 4 + numberBonus + (unusualMatches * 6)))),
    februaryChance: Math.min(92, Math.max(12, Math.round(78 - score * 0.42 - tokens.length + detailMatches * 3))),
  }
}
