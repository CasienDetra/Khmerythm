/* Port of the original khmer_texts.js */
import { generateRandomParagraph, randomWordCount } from './khmerWords'

function getRandomText(): string {
    return generateRandomParagraph(randomWordCount())
}

export { getRandomText }
