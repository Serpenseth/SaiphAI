const { spawn } = require('child_process');
const ProcessLauncher = {
  /**
    * Launches a program with specified arguments.
    *
    * @param {string} command - The executable to run.
    * @param {Array<string>} args - Array of arguments.
    * @param {Object} options - Spawn options.
    * @returns {Promise<{stdout: string, stderr: string, exitCode: number}>}
  */
  launch(command, args = [], options = {}) {
    const { stdout, stderr, failure, ...spawnOptions } = options;
    const child = spawn(command, args, {
      ...spawnOptions,
      shell: false,
      env: { ...process.env, ...spawnOptions.env }
    });

    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (text) => stdout?.(text));
    child.stderr.on('data', (text) => stderr?.(text));

    child.on('error', (err) => failure?.(err));;
  }
}

module.exports = { ProcessLauncher };
