const http = require('http');
const { SYSTEM_PROMPT } = require("./system_prompt.js");

const OllamaInstance = {
  async isLoggedIn() {
    try {
      const response = await fetch("http://127.0.0.1:11434/api/me", {
          method: "POST",
      });

      return response.ok;
    }
    catch(_) { return false };
  },

  async sendChat(messages, model) {
    const userMessages = Array.isArray(messages)
      ? messages
      : [{ role: "user", content: messages }];

    const formattedMsg = [
      { role: "system", content: SYSTEM_PROMPT },
      ...userMessages,
    ];

    const response = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: formattedMsg,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();

      if (errorText.includes("fetch")) {
        throw new Error("Ollama is not running, or is not accepting connections");
      }

      throw new Error(errorText);
    }

    return response.json();
  },

  async supportsVision(model) {
    try {
      const response = await fetch(`http://localhost:11434/api/show`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: model }),
      });

      const data = await response.json();
      return data.capabilities.includes('vision');
    }
    catch(e) { throw e };
  },

  async getInstalledModels() {
    return new Promise((resolve, reject) => {
      const req = http.get(`http://localhost:11434/api/tags`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            resolve(parsed.models || []);
          }
          catch (e) { reject(e) };
        });
      });
      req.on('error', () => reject(new Error('Failed to connect')));
      req.setTimeout(1000, () => {
        req.destroy();
        reject(new Error('Timeout'));
      });
    });
  },
}
module.exports = { OllamaInstance };
