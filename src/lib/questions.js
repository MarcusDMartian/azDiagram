/**
 * Generates clarifying questions based on detected gaps.
 * 
 * @param {Array} gaps - Array of gap objects from detectGaps
 * @returns {Array} - Array of strings (questions)
 */
export function generateQuestions(gaps) {
  const questions = [];

  gaps.forEach(gap => {
    switch (gap.type) {
      case 'actor_missing':
        questions.push('Could you specify who this feature is for? (e.g., Guest, Registered Member, Admin)');
        break;
      case 'ambiguous_goal':
        questions.push('What specific action should happen here? Try to use a verb like "Create", "Calculate", or "Send".');
        break;
      case 'missing_benefit':
        questions.push('What is the desired outcome or business value of this action?');
        break;
      default:
        questions.push('Could you provide more context for this requirement?');
    }
  });

  return questions;
}
