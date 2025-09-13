// File: polly-client-examples.js

const { castVote, getPollResults } = require('./polly-client');

// Example usage
async function demonstratePollyFunctions() {
  const API_KEY = 'your-api-key-here';
  const POLL_ID = 'example-poll-id';
  const OPTION_ID = 'option-1-id';
  const VOTER_ID = 'user-12345';
  
  try {
    // Example 1: Cast a vote
    console.log('Casting a vote...');
    const voteResult = await castVote(POLL_ID, OPTION_ID, VOTER_ID, API_KEY);
    console.log('Vote cast successfully:', voteResult);
    
    // Example 2: Get poll results
    console.log('\nRetrieving poll results...');
    const results = await getPollResults(POLL_ID, API_KEY);
    console.log('Poll results:', results);
    
  } catch (error) {
    console.error('Demonstration failed:', error.message);
  }
}

// Run the demonstration if this file is executed directly
if (require.main === module) {
  demonstratePollyFunctions();
}