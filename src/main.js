import { renderSteps } from "./components/steps.js";
import { initDemo } from "./components/demo.js";
import { initLab } from "./components/lab.js";

renderSteps(document.getElementById("steps"));
initDemo();
initLab();
