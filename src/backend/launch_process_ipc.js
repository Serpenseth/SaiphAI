const { ProcessLauncher } = require('./ProcessLauncher.js');

const launchOllama = async (event) => {
  await ProcessLauncher.launch("ollama", ["serve"], {
    stdout: (msg) => event.sender.send("ollama:stdout", msg),
    stderr: (err) => event.sender.send("ollama:stderr", err),
    failure: (err) => event.sender.send("ollama:failure", err),
  });
}

module.exports = { launchOllama };
