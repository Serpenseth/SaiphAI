import { Intro } from "./Intro.js";

function destroyIntroModal() {
  document.getElementById("intro-model-instructions").remove();
}

function App() {
  window.configAPI.readConfig().then(config => {
    new Intro()
      .create()
      .setupClickEvents()
      .show();

    /*
    if (!config) { console.log("Yo") }
    else { console.log("Not yo") };
    */
  });
}

App();
