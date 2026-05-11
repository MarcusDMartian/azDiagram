/**
 * Detects gaps or ambiguities in a requirement model.
 * 
 * @param {Object} model - { actor, goal, benefit }
 * @returns {Array} - Array of gap objects { type, severity, message }
 */
export function detectGaps(model) {
  const gaps = [];

  // Actor check
  if (!model.actor || model.actor.toLowerCase() === 'unknown') {
    gaps.push({
      type: 'actor_missing',
      severity: 'high',
      message: 'Actor is missing or unidentified. Who is performing this action?'
    });
  }

  // Goal check
  if (!model.goal || model.goal.trim().length < 5) {
    gaps.push({
      type: 'ambiguous_goal',
      severity: 'high',
      message: 'The goal is too brief or ambiguous. Describe the action in more detail.'
    });
  }

  // Benefit check
  if (!model.benefit || model.benefit.trim().length === 0) {
    gaps.push({
      type: 'missing_benefit',
      severity: 'medium',
      message: 'Why is this feature needed? Adding a "so that" benefit helps the team understand value.'
    });
  }

  return gaps;
}
