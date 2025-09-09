/**
 * Shipday API Configuration
 * This module handles the configuration and initialization of the Shipday API client
 */

// Get the API key from environment variables
const SHIPDAY_API_KEY = process.env.SHIPDAY_API_KEY;

if (!SHIPDAY_API_KEY) {
  throw new Error('SHIPDAY_API_KEY is not defined in environment variables');
}

// Shipday API base URL
const SHIPDAY_BASE_URL = 'https://api.shipday.com';

/**
 * Shipday API Client Configuration
 */
export const shipdayConfig = {
  apiKey: SHIPDAY_API_KEY,
  baseUrl: SHIPDAY_BASE_URL,
  headers: {
    'Authorization': `Bearer ${SHIPDAY_API_KEY}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

/**
 * Create a configured fetch function for Shipday API calls
 * @param {string} endpoint - The API endpoint to call
 * @param {Object} options - Fetch options
 * @returns {Promise<Response>} - The fetch response
 */
export async function shipdayRequest(endpoint, options = {}) {
  const url = `${SHIPDAY_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      ...shipdayConfig.headers,
      ...options.headers
    }
  };

  const mergedOptions = {
    ...defaultOptions,
    ...options
  };

  try {
    const response = await fetch(url, mergedOptions);
    
    if (!response.ok) {
      throw new Error(`Shipday API error: ${response.status} ${response.statusText}`);
    }
    
    return response;
  } catch (error) {
    console.error('Shipday API request failed:', error);
    throw error;
  }
}

/**
 * Test the Shipday API connection
 * @returns {Promise<boolean>} - True if connection is successful
 */
export async function testShipdayConnection() {
  try {
    const response = await shipdayRequest('/test', { method: 'GET' });
    return response.ok;
  } catch (error) {
    console.error('Shipday connection test failed:', error);
    return false;
  }
}

export default shipdayConfig;
