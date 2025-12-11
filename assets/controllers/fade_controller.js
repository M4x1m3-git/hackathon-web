// assets/controllers/fade_controller.js
import { Controller } from "@hotwired/stimulus"
export default class extends Controller {
    static identifier = "fade"

    connect() {
        this.element.classList.add("opacity-0", "translate-y-2")
        setTimeout(() => {
            this.element.classList.add("transition", "duration-700", "ease-out", "opacity-100", "translate-y-0")
        }, 100)
    }
}
