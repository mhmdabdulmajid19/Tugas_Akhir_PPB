const USER_IDENTIFIER_KEY = "user_identifier";

/**
 * Service for user-related operations
 */
class UserService {
  /**
   * Get or generate user identifier
   * @returns {string} User identifier
   */
  getUserIdentifier() {
    let userId = localStorage.getItem(USER_IDENTIFIER_KEY);

    if (!userId) {
      userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem(USER_IDENTIFIER_KEY, userId);
    }

    return userId;
  }

  /**
   * Clear user identifier
   */
  clearUserIdentifier() {
    localStorage.removeItem(USER_IDENTIFIER_KEY);
  }
}

export default new UserService();