// File: polly-client.js

const API_BASE_URL = 'https://api.polly.ai/v1';

/**
 * Casts a vote on an existing poll
 * @param {string} pollId - The ID of the poll to vote on
 * @param {string} optionId - The ID of the option to vote for
 * @param {string} voterId - Unique identifier for the voter (optional for some polls)
 * @param {string} apiKey - API key for authentication
 * @returns {Promise<Object>} The response from the API
 * @throws {Error} If the request fails or returns an error status
 */
async function castVote(pollId, optionId, voterId = null, apiKey) {
  try {
    const requestBody = {
      optionId: optionId
    };
    
    // Add voterId if provided
    if (voterId) {
      requestBody.voterId = voterId;
    }
    
    const response = await fetch(`${API_BASE_URL}/polls/${pollId}/vote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Vote failed: ${errorData.message || response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error casting vote:', error.message);
    throw error;
  }
}

/**
 * Retrieves results for a specific poll
 * @param {string} pollId - The ID of the poll to get results for
 * @param {string} apiKey - API key for authentication
 * @returns {Promise<Object>} The poll results data
 * @throws {Error} If the request fails or returns an error status
 */
async function getPollResults(pollId, apiKey) {
  try {
    const response = await fetch(`${API_BASE_URL}/polls/${pollId}/results`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Failed to get poll results: ${errorData.message || response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error retrieving poll results:', error.message);
    throw error;
  }
}

// Export functions for use in other modules
module.exports = {
  castVote,
  getPollResults
};