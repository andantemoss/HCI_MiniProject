const ACTIVE_PROVIDER = "ollama"; 

const CONFIG = {
    ollama: {
        url: "http://localhost:11434/api/generate",
        model: "gemma4:e4b-custom-enhanced"
    },
    openrouter: {
        url: "https://openrouter.ai/api/v1/chat/completions",
        apiKey: "your-api-key", 
        // model: "liquid/lfm-2.5-2.6b:free"
        // model: "nvidia/nemotron-3.5-super-vl:free"
        model: "openrouter/free"
    }
};