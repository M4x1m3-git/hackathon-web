// // /*
//  * Welcome to your app's main JavaScript file!
//  *
//  * This file will be included onto the page via the importmap() Twig function,
//  * which should already be in your base.html.twig.
//  */
// import './styles/app.css';
//
// // import './bootstrap'; // Stimulus controllers
// // assets/app.js
// // import './stimulus_bootstrap.js';
// import './stimulus_bootstrap.js';
//
//
// console.log('This log comes from assets/app.js - welcome to AssetMapper! 🎉');
//
// import { Application } from "@hotwired/stimulus";
// import './styles/app.css';
//
// window.Stimulus = Application.start();
//
// const context = require.context('./controllers', false, /_controller\.js$/);
//
// context.keys().forEach((key) => {
//     const controllerModule = context(key);
//     const controller = controllerModule.default;
//
//     if (controller && controller.identifier) {
//         window.Stimulus.register(controller.identifier, controller);
//         console.log("Stimulus controller chargé :", controller.identifier);
//     }
// });
//
// assets/app.js
import { Application } from "@hotwired/stimulus"

// Import des controllers avec .js
import FormWizardController from "./controllers/form-wizard_controller.js";
import cardController from "./controllers/card_controller.js";
import fadeController from "./controllers/fade_controller.js";
import flipController from "./controllers/flip_controller.js";
import hoverController from "./controllers/hover_controller.js";
import cascadeController from "./controllers/cascade_controller.js";

const application = Application.start()

application.register('form-wizard', FormWizardController);
application.register("card", cardController)
application.register("fade", fadeController)
application.register("flip", flipController)
application.register("hover", hoverController)
application.register("cascade", cascadeController)

