// API Configuration
// To use AI-powered chat, set your API key here or call setupAPIKey() in the browser console
const API_CONFIG = {
    // Set your OpenAI API key here
    // Or call: setupAPIKey() in browser console
    apiKey: null,
    
    // API endpoint (OpenAI format)
    endpoint: 'https://api.openai.com/v1/chat/completions',
    model: 'gpt-3.5-turbo',
    
    // Alternative: You can use other AI services by changing the endpoint and format
    // Example for Anthropic Claude:
    // endpoint: 'https://api.anthropic.com/v1/messages',
    // model: 'claude-3-sonnet-20240229'
};

// To set API key, open browser console and type:
// setupAPIKey()
// Or modify the apiKey value above directly

