/**
 * Parses a user story string into structured components.
 * 
 * @param {string} story - The raw user story text.
 * @returns {Object} - { actor, goal, benefit }
 */
export function parseStory(story) {
  // Pattern: As a [actor], I want [goal] so that [benefit]
  const canonicalRegex = /As\s+an?\s+([^,]+),\s+I\s+want\s+(?:to\s+)?(.+?)(?:\s+so\s+that\s+(?:I\s+can\s+)?(.+?))?\.?$/i;
  const match = story.match(canonicalRegex);

  if (match) {
    return {
      actor: match[1].trim(),
      goal: match[2].trim(),
      benefit: match[3] ? match[3].trim() : null,
    };
  }

  // Fallback for free-form (simplified)
  const fallbackActor = story.match(/(user|customer|admin|actor)/i);
  return {
    actor: fallbackActor ? fallbackActor[0] : 'unknown',
    goal: story,
    benefit: null,
  };
}
