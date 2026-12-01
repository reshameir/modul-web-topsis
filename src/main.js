import { renderSteps } from "./components/steps.js";
import { initDemo } from "./components/demo.js";
import { initLab } from "./components/lab.js";
import { initComparison } from "./components/comparison.js";

renderSteps(document.getElementById("steps"));
initDemo();
initLab();
initComparison();
