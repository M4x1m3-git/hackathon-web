import { Controller } from '@hotwired/stimulus';
// data-controller="card-hover"
export default class extends Controller {
    static identifier = "flip"
    static values = { tilt: { type: Number, default: 8 }, scale: { type: Number, default: 1.02 } }

    connect() {
        this.onMove = this.onMove.bind(this);
        this.onLeave = this.onLeave.bind(this);

        this.tiltEnabled = false;

        // les cartes
        this.card1 = this.element.querySelector('[data-flip-hack="1"]');
        this.card2 = this.element.querySelector('[data-flip-hack="2"]');

        this.element.addEventListener('mouseenter', () => this.onHover());
        this.element.addEventListener('mousemove', this.onMove);
        this.element.addEventListener('mouseleave', this.onLeave);
        this.element.style.transition = 'transform 180ms ease, box-shadow 180ms ease';
    }

    disconnect() {
        this.element.removeEventListener('mousemove', this.onMove);
        this.element.removeEventListener('mouseleave', this.onLeave);
    }

    onHover() {
        this.tiltEnabled = false; // reset tilt
        this.element.style.transform = 'rotateY(180deg)';

        const onTransitionEnd = () => {
            this.tiltEnabled = true;
            this.element.removeEventListener('transitionend', onTransitionEnd);
        };
        this.element.addEventListener('transitionend', onTransitionEnd);

        this.card1.classList.add('hidden');
        this.card2.classList.remove('hidden');
    }



    onMove(e) {
        if (!this.tiltEnabled) return;
        const rect = this.element.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        const rotateX = this.tiltValue * (-dy);
        const rotateY = this.tiltValue * dx;
        this.element.style.transform = `perspective(800px) rotateY(180deg) rotateX(${rotateX}deg) scale(${this.scaleValue})`;
        this.element.style.boxShadow = '0 12px 30px rgba(0,0,0,.35)';
    }


    onLeave() {
        this.tiltEnabled = false;
        this.element.style.transform = 'rotateY(0deg)';
        this.element.style.boxShadow = '0 8px 18px rgba(0,0,0,.25)';

        this.card1.classList.remove('hidden');
        this.card2.classList.add('hidden');
    }

}
