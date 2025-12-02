// API Configuration
// Using Google Gemini API - Basic Model
const API_CONFIG = {
    // Google Gemini API key
    apiKey: 'AIzaSyDfBKhPWw7-2LzU_csvdVm-4S2pGNco5Bk',
    
    // Google Gemini API endpoint - Using gemini-1.5-flash (basic/fast model)
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
    model: 'gemini-1.5-flash',
    
    // API type for handling different formats
    apiType: 'google' // 'openai' or 'google'
};

// Note: The API key is now configured and ready to use!
// The chat will automatically use Google Gemini for AI-powered responses.

