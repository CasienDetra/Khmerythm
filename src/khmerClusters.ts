/* Khmer clusters must stay in one text node so the browser can shape them.
   Pattern ported from Manethpak/type-kor (src/engine/khmer.ts). */

/* U+1780-U+17A2 consonants and U+17A3-U+17B3 independent vowels: every base
   in the block must be able to anchor, or a following vowel sign, register
   or coeng subscript splits the cluster and browser shaping breaks. */
const BASE = '[\\u1780-\\u17B3]'
const REGISTER_SHIFT = '[\\u17C9\\u17CA]'
const SIGN = '[\\u17C6-\\u17C8\\u17CB\\u17CD-\\u17D1\\u17D3\\u17DD]'

const KCC_PATTERN = new RegExp(
  `${BASE}[\\u17CC\\u17C9\\u17CA]?` +
    `(?:\\u17D2${BASE}${REGISTER_SHIFT}?){0,2}` +
    '(?:[\\u200C\\u200D]?[\\u17B6-\\u17C5])?' +
    `${SIGN}{0,2}` +
    `(?:\\u200D\\u17D2${BASE})?` +
    '|[\\s\\S]',
  'gu',
)

export function clusterKhmerText(input: string): string[] {
  /* matchAll never advances the shared g-flagged regex itself, but reset it
     so a future exec()/test() on KCC_PATTERN cannot desync the clusters. */
  KCC_PATTERN.lastIndex = 0
  return Array.from(input.matchAll(KCC_PATTERN), (match) => match[0])
}
