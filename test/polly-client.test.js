// File: test/polly-client.test.js

const { castVote, getPollResults } = require('../polly-client');

// Mock fetch globally
global.fetch = jest.fn();

describe('Polly API Client', () => {
  const API_KEY = 'test-api-key';
  const POLL_ID = 'test-poll-id';
  const OPTION_ID = 'test-option-id';
  
  beforeEach(() => {
    fetch.mockClear();
  });
  
  describe('castVote', () => {
    it('should successfully cast a vote', async () => {
      const mockResponse = { success: true, message: 'Vote recorded' };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      });
      
      const result = await castVote(POLL_ID, OPTION_ID, 'voter-123', API_KEY);
      
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining(`/polls/${POLL_ID}/vote`),
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            'Authorization': `Bearer ${API_KEY}`
          })
        })
      );
      
      expect(result).toEqual(mockResponse);
    });
    
    it('should handle API errors', async () => {
      const mockError = { message: 'Poll not found' };
      fetch.mockResolvedValueOnce({
        ok: false,
        json: () => Promise.resolve(mockError)
      });
      
      await expect(castVote(POLL_ID, OPTION_ID, 'voter-123', API_KEY))
        .rejects
        .toThrow('Vote failed: Poll not found');
    });
  });
  
  describe('getPollResults', () => {
    it('should successfully retrieve poll results', async () => {
      const mockResults = {
        pollId: POLL_ID,
        question: 'Test Question',
        options: [
          { id: OPTION_ID, text: 'Option 1', votes: 10 }
        ]
      };
      
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResults)
      });
      
      const results = await getPollResults(POLL_ID, API_KEY);
      
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining(`/polls/${POLL_ID}/results`),
        expect.objectContaining({
          method: 'GET',
          headers: expect.objectContaining({
            'Authorization': `Bearer ${API_KEY}`
          })
        })
      );
      
      expect(results).toEqual(mockResults);
    });
  });
});