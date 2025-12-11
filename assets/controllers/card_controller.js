// assets/controllers/card_controller.js
import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
    static identifier = "card"
    connect() {
        this.element.addEventListener("mouseenter", () => this.hover(true));
        this.element.addEventListener("mouseleave", () => this.hover(false));
    }

    hover(active) {
        const classes = ["-translate-y-1", "shadow-xl", "transition", "duration-300", "ease-out"];
        classes.forEach(c => {
            if (active) {
                this.element.classList.add(c);
            } else {
                this.element.classList.remove(c);
            }
        });
    }
}
