function welcomeModalHTML() {
  return `
  <div id="welcome-modal">
    <h1>Welcome to SaiphAI!</h1>
    <p class="subtitle-intro">Your Coding Workspace... Smarter</p>
      <div class="intro-text">
        SaiphAI helps you work with your code. It can read your projects, find bugs, build applications, and more!
        <div class="btn-bottom-container">
          <button id="btn-get-started" class="btn btn-primary modal-nav-button">
            Get Started
          </button>
      </div>
    </div>
  </div>`;
}

function ollamaDetectedHTML() {
  return `
  <div id="ollama-detected" class="intro-text" style="content-visibility: hidden;">
    <!-- Select default model -->
    <div id="ollama-stats-container" class="intro-text" style="content-visibility: hidden;">
      <h1> Ollama Setup</h1>
      <p>Ollama is installed. Below is a brief breakdown of Ollama status:</p><br>

      <ul class="details">
        <li id="ollama-connection">Connection:</li>
        <li id="model-count">Total Models Found:</li>
        <li id="models-installed">Default Model:
          <select id="details-modal-select" class="details-modal-select">
            <option></option>
            </select>
        </li>
      </ul>
      <br>
      <p class="secondary-text">The Default model can be changed at any time via settings</p>

      <div class="btn-bottom-container">
        <button id="close-ollama-details" class="btn btn-secondary modal-nav-button">Choose another AI framework</button>
        <button id="ollama-detected-complete" class="btn btn-primary modal-nav-button">Complete setup</button>
      </div>
    </div>

    <!-- No models found -->
    <div id="no-models" class="intro-text" style="content-visibility: hidden">
      <h1> Ollama Setup</h1>
      <h3 style="margin-bottom: -0.5rem;">Ollama is installed, but no models were found</h3>
      <div style="margin-bottom: 16px; padding: 1.25em; margin-top: 0.5rem;">
        <p style="color: #eff1f3; padding-bottom: 1.5em;">To install an Ollama model, follow the steps below:</p>
        <ol type="1">
          <li>Select a model from the
            <a id="ollama-link" href="https://ollama.com/library?sort=newest" target="_blank" style="margin-left: 2px;">Ollama models page</a>
          </li>
          <li>Paste the model's name:
            <input id="ollama-model-to-pull" class="input model-pull" placeholder="example: mistral-medium-3.5:latest"></input>
          </li>
          <li id='press-download-to-start' style='display: none;'>Press the "Download Model" button below to start the download</li>
        </ol>

        <p id="download-error" class="download-error" style="display: none; margin-top: 0.5rem; margin-bottom: 0.5rem;"></p>

        <button id="dl-ollama-model" class="btn btn-secondary" style="display: none; margin-top: 4px">Download Model</button>
        <div style='margin-top: 1.5em;'>
          <p id="dl-text" style="display: none; padding-top: 0; color: #eff1f3; font-size: 1.2rem;"><strong>Downloading...</strong></p>
          <p id="ollama-dl-progress-text"></p>
        </div>
        <button id='abort-ollama-model-dl' class="btn btn-secondary modal-nav-button" style='display: none;'>
          Cancel download
        </button>
      </div>

      <div class="btn-bottom-container">
        <button id="close-ollama-model-dl" class="btn btn-primary modal-nav-button">Choose another AI framework</button>
        <button id="verify-ollama-after-model-dl" class="btn btn-primary modal-nav-button" style="display: none">Continue</button>
      </div>
    </div>
  </div>`;
}

function frameworkSelectionHTML() {
  return `
  <div id="model-selection" class="intro-text" style="content-visibility: hidden">
    <h1>AI framework preference</h1>
    <h3 style="margin-top: -1rem">Click on which AI framework you want to use</h3>
    <div class="model-options">
      <!-- OpenAI  -->
      <div class="model-card" id="option-openai">
        <img
          src="../assets/OpenAI-white-monoblossom.png"
          style="height: 65px; width: 65px; align-item: self;"
        >
        <h2 style="margin-top: 0.85rem">OpenAI</h2>
        <p class="secondary-text">
          OpenAI is an AI research and deployment company that builds advanced machine-learning models and tools (e.g., the GPT and DALL·E families)
        </p>
      </div>
      <!-- Ollama  -->
      <div class="model-card" id="option-ollama">
        <!-- <div class="badge">Advanced</div> -->
        <img
          src="https://ollama.com/public/assets/c889cc0d-cb83-4c46-a98e-0d0e273151b9/42f6b28d-9117-48cd-ac0d-44baaf5c178e.png"
          style="height: 48px; width: 48px; align-item: self; margin-top: 0.55rem;"
        >
        <h2 style="margin-top: 1em">Ollama</h2>
        <p class="secondary-text">Full-powered local open-source AI models.</p>
        <p>System requirements vary on model's size</p><br>
        <p>Minimum requirements for a 1B to 3B model: GTX 1650 or Apple M1 and 8 GB of RAM</p>
      </div>
    </div>
    <p class="subtitle" style="margin-bottom: -1em;">
      <b>Note</b>: If you have Ollama installed, make sure that it's running before selecting Ollama
    </p>
    <p class="subtitle" style="margin-bottom: -3em; color: #f59e0b; font-size: 0.7em">
      SaiphAI is not endorsed by, sponsored by, or partnered with OpenAI or Ollama in any way.
    </p>
  </div> `;
}

function openAiHTML() {
  return `
  <div id="login-openai" class="login-openai" style="content-visibility: hidden">
    <h1>OpenAI setup</h1>
    <div id='api-key-container'>
      <p class="subtitle">Enter your OpenAI API key</p>
      <p class="secondary-text" style="margin-top: -1rem">This key will be used to send prompts to OpenAI models</p>
      <div class="model-login">
        <p style="margin-bottom: 5px;"> API key:</p>
        <input id="openai-acc" class="input model-pull" placeholder="sk-proj-..." style="width: 512px"></input>
      </div>
      <p id="openai-apikey-error" class="download-error" style="display: none; margin-top: -3em; margin-bottom: 4em"></p>

      <div style="display: flex; flex-direction: column; margin-top: -3em; gap: 1rem;">
        <button id="verify-openai-key" class="btn btn-secondary modal-action-btn" style="display: none;">Verify</button>
        <p class="secondary-text" style="font-size: 0.85rem; margin-top: 0.25rem;">Can't find your OpenAI API key?</p>
        <a href="https://platform.openai.com/api-keys" target="_blank" style="margin-left: 3px; margin-top: -0.75rem;">Click here</a>
      </div>
    </div>

    <div id="loading-overlay-openai" class="loading-overlay" style="display: none;">
      <h1>Verfiying API key. Please wait...</h1>
      <p class="text-secondary">No api credits will be used</p>
      <div class="spinner"></div>
    </div>
    <div id='openai-stats-container' style="content-visibility: hidden">
      <p>OpenAI is ready to go. Below is a brief breakdown of OpenAI status:</p><br>
      <ul class="details openai-details">
        <li>✔️ Connected to OpenAI</li>
        <li id="openai-model-count"></li>
        <li>Default Model:
          <select  id="openai-model-select" class="details-modal-select">
            <option></option>
            </select>
        </li>
      </ul>
      <br>
      <p class="secondary-text">The Default model can be changed at any time via settings</p>
    </div>

    <div class="btn-bottom-container">
      <button id="close-openai-setup" class="btn btn-secondary modal-nav-button">Go back</button>
      <button id="continue-openai-setup" class="btn btn-primary modal-nav-button" style="display: none;">
        Continue
      </button>
    </div>
  </div>`;
}

export {
    welcomeModalHTML,
    ollamaDetectedHTML,
    frameworkSelectionHTML,
    openAiHTML,
};
