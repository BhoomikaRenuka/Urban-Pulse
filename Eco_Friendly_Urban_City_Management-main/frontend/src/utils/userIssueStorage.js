/**
 * Utility functions for storing and retrieving user issues
 */

/**
 * Get the current user ID from localStorage
 * @returns {string|null} The current user ID or null if not found
 */
const getCurrentUserId = () => {
  try {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = userData.id || null;
    console.log('Current user ID from localStorage:', userId, 'Full user data:', userData);
    return userId;
  } catch (err) {
    console.error('Error getting current user ID:', err);
    return null;
  }
};

/**
 * Save an issue for the current user
 * @param {Object} issue - The issue to save
 */
const saveIssueForCurrentUser = (issue) => {
  const userId = getCurrentUserId();
  if (!userId) {
    console.error('Cannot save issue: No user ID found');
    return;
  }

  try {
    // Make sure the issue has the required properties
    if (!issue || !issue.title) {
      console.error('Cannot save invalid issue:', issue);
      return;
    }

    // Get existing issues for this user
    const userIssues = getUserIssues(userId) || [];
    console.log(`Current issues for user ${userId}:`, userIssues);

    // Check if the issue already exists
    const existingIssueIndex = userIssues.findIndex(i =>
      (i && issue && ((i.id && i.id === issue.id) || (i._id && i._id === issue._id)))
    );

    let updatedIssues;
    if (existingIssueIndex >= 0) {
      // Update existing issue
      console.log(`Updating existing issue at index ${existingIssueIndex}`);
      updatedIssues = [...userIssues];
      updatedIssues[existingIssueIndex] = issue;
    } else {
      // Add new issue
      console.log('Adding new issue');
      updatedIssues = [...userIssues, issue];
    }

    // Save back to localStorage
    localStorage.setItem(`userIssues_${userId}`, JSON.stringify(updatedIssues));
    console.log(`Saved issues for user ${userId}:`, updatedIssues);
  } catch (err) {
    console.error('Error saving issue for current user:', err);
  }
};

/**
 * Get all issues for a specific user
 * @param {string} userId - The user ID
 * @returns {Array} Array of issues for the user
 */
const getUserIssues = (userId) => {
  if (!userId) {
    console.warn('Cannot get issues: No user ID provided');
    return [];
  }

  try {
    const issues = JSON.parse(localStorage.getItem(`userIssues_${userId}`) || '[]');
    console.log(`Retrieved ${issues.length} issues for user ${userId} from localStorage`);
    return issues;
  } catch (err) {
    console.error(`Error getting issues for user ${userId}:`, err);
    return [];
  }
};

/**
 * Get all issues for the current user
 * @returns {Array} Array of issues for the current user
 */
const getCurrentUserIssues = () => {
  const userId = getCurrentUserId();
  if (!userId) {
    console.warn('Cannot get current user issues: No user ID found');
    return [];
  }

  const issues = getUserIssues(userId);
  console.log(`Retrieved ${issues.length} issues for current user ${userId}`);
  return issues;
};

/**
 * Update an issue for the current user
 * @param {string} issueId - The ID of the issue to update
 * @param {Object} updates - The updates to apply to the issue
 */
const updateIssueForCurrentUser = (issueId, updates) => {
  const userId = getCurrentUserId();
  if (!userId) {
    console.error('Cannot update issue: No user ID found');
    return;
  }

  if (!issueId) {
    console.error('Cannot update issue: No issue ID provided');
    return;
  }

  try {
    const userIssues = getUserIssues(userId);
    console.log(`Updating issue ${issueId} for user ${userId}. Current issues:`, userIssues);

    const issueToUpdate = userIssues.find(issue =>
      issue && (issue.id === issueId || issue._id === issueId)
    );

    if (!issueToUpdate) {
      console.warn(`Issue ${issueId} not found for user ${userId}`);
      return;
    }

    const updatedIssue = { ...issueToUpdate, ...updates };
    console.log('Updated issue object:', updatedIssue);

    // Save the updated issue
    saveIssueForCurrentUser(updatedIssue);

    console.log(`Successfully updated issue ${issueId} for user ${userId}`);
  } catch (err) {
    console.error(`Error updating issue ${issueId} for user ${userId}:`, err);
  }
};

export {
  getCurrentUserId,
  saveIssueForCurrentUser,
  getUserIssues,
  getCurrentUserIssues,
  updateIssueForCurrentUser
};
