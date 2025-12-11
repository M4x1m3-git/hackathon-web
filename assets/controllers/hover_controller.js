import { Controller } from "@hotwired/stimulus"
export default class extends Controller {
    static identifier = "hover"
    static targets = ["card"]
    connect() {
        this.cardTargets.forEach(card => {
            card.addEventListener("mouseenter", () => {
                card.classList.add(
                    "scale-[1.03]",
                    "shadow-lg",
                    "shadow-indigo-500/20",
                    "border-indigo-400/30",
                    "transition",
                    "duration-300"
                )
            })
            card.addEventListener("mouseleave", () => {
                card.classList.remove(
                    "scale-[1.03]",
                    "shadow-lg",
                    "shadow-indigo-500/20",
                    "border-indigo-400/30"
                )
            })
        })
    }
}
