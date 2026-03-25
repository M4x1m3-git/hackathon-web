import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = { currentStep: Number }
    lastPreviewData = {};
    formData = {};  // Ceci doit être l'attribut de la classe (c'est bien ici qu'on garde les données)
    static targets = [
        'step', 'stepper', 'form',
        'adresseGroup', 'urlGroup',
        'finGroup', 'dateHelp',
        'inscriptionGroup',
        'preview'
    ]

    connect() {
        if (!this.currentStepValue) this.currentStepValue = 1;
        this.updateUI();
        this.updatePreview();
    }

    // Navigation
    validateCurrentStep() {
        const currentStep = this.stepTargets[this.currentStepValue - 1]; // Récupère l'étape courante
        const requiredFields = currentStep.querySelectorAll('[required]'); // Récupère tous les champs obligatoires dans l'étape

        // Vérifie si tous les champs obligatoires sont remplis
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                return false; // Si un champ est vide, retourne false
            }
        }

        return true; // Si tous les champs sont remplis, retourne true
    }

    // Fonction pour avancer à l'étape suivante
    goNext() {
        if (this.validateCurrentStep()) {
            // Vérification des patterns des champs
            const currentStep = this.stepTargets[this.currentStepValue - 1];
            const fieldsWithPattern = currentStep.querySelectorAll('[pattern]'); // Sélectionne les champs avec un attribut pattern

            let patternValid = true;

            // Vérifie chaque champ avec un pattern
            for (let field of fieldsWithPattern) {
                const pattern = new RegExp(field.pattern);
                if (field.value && !pattern.test(field.value)) {
                    patternValid = false;
                    alert(`Le champ "${field.name}" n'est pas valide.`);
                    break; // On arrête dès qu'on trouve un champ invalide
                }
            }

            // Si tous les champs sont valides (y compris ceux avec des patterns), on passe à l'étape suivante
            if (patternValid) {
                if (this.currentStepValue < this.stepTargets.length) {
                    this.currentStepValue++;
                    const currentData = this.getFormData();
                    this.updateFormData(currentData);
                    this.updatePreview();
                    this.updateUI();
                }
            }
        } else {
            alert('Tous les champs obligatoires doivent être remplis avant de passer à l\'étape suivante.');
        }
    }

    goPrev() {
        if (this.currentStepValue > 1) {
            this.currentStepValue--;
            this.updateUI();
        }
    }

    updateVisibilityAndFocus() {
        this.stepTargets.forEach((el) => {
            const stepN = parseInt(el.dataset.step, 10);
            if (stepN === this.currentStepValue) {
                el.querySelectorAll('input, select, textarea').forEach(input => {
                    if (!el.hidden) {
                        input.removeAttribute('tabindex');
                    } else {
                        input.setAttribute('tabindex', '-1');
                    }
                });
            }
        });
    }

    updateUI() {
        this.stepTargets.forEach((el) => {
            const stepN = parseInt(el.dataset.step, 10);
            el.hidden = (stepN !== this.currentStepValue);
        });

        this.stepperTargets.forEach((el, idx) => {
            const active = (idx + 1) === this.currentStepValue;
            el.classList.toggle('bg-blue-600', active);
            el.classList.toggle('text-white', active);
            el.classList.toggle('bg-gray-200', !active);
            el.classList.toggle('text-gray-700', !active);
        });

        this.updateVisibilityAndFocus();
    }

    // Étape 1 : type
    onTypeChange(event) {
        const type = event.target.value; // 'presentiel' | 'en-ligne'
        const isPres = (type === 'presentiel');
        this.adresseGroupTarget.hidden = !isPres;
        this.urlGroupTarget.hidden = isPres;
        this.updatePreview();
    }

    // Étape 2 : dates
    toggleFin(event) {
        const checked = event.target.checked;
        this.finGroupTarget.hidden = !checked;
        this.updatePreview();
    }

    onDateChange() {
        const debut = this.formTarget.querySelector('input[name="hackathon[dateHeureDebut]"]').value;
        const finEl = this.formTarget.querySelector('input[name="hackathon[dateHeureFin]"]');
        const help = this.dateHelpTarget;
        help.textContent = '';
        if (finEl && finEl.value && debut) {
            const d1 = new Date(debut);
            const d2 = new Date(finEl.value);
            if (d2 < d1) {
                help.textContent = '⚠️ La date de fin doit être postérieure à la date de début.';
            }
        }
        this.updatePreview();
    }

    // Étape 3 : inscriptions
    onInscriptionChange(event) {
        const need = (event.target.value === 'oui');
        this.inscriptionGroupTarget.hidden = !need;
        this.updatePreview();
    }

    // Met à jour les données globales
    updateFormData(newData) {
        this.formData = { ...this.formData, ...newData };  // Fusionne les nouvelles données avec les anciennes
    }

    // Preview (étape 4 & mise à jour live)
    updatePreview() {
        const data = this.serialize(); // Récupérer toutes les données actuelles du formulaire
        this.updateFormData(data);  // Met à jour les données globales avec les nouvelles
        // console.log("Preview data:", this.formData);  // Vérification dans la console

        const previewLines = [];

        previewLines.push(`Type : ${this.formData["[type]"] || 'Non spécifié'}`);
        // console.log("Form data ::::::", this.formData)
        if (this.formData["[type]"] === 'presentiel') {
            previewLines.push(`Lieu : ${this.formData["[lieu]"] || 'Non spécifié'}`);
            previewLines.push(`Adresse : ${this.formData["[adresse]"] || 'Non spécifiée'}`);
            previewLines.push(`Ville : ${this.formData["[ville]"] || 'Non spécifiée'} ${this.formData["[cp]"] || ''}`);
        }
        if (this.formData["[type]"] === 'en-ligne') {
            previewLines.push(`URL : ${this.formData["[url]"]  || 'Non spécifiée'}`);
        }

        previewLines.push(`Début : ${this.formData["[dateHeureDebut]"] || 'Non précisé'}`);
        if (this.formData["multiJours"]) {
            previewLines.push(`Fin : ${this.formData["[dateHeureFin]"] || 'Non précisée'}`);
        }

        previewLines.push(`Inscriptions obligatoires : ${this.formData["[inscriptionObligatoire]"] || 'Non spécifié'}`);
        if (this.formData["[inscriptionObligatoire]"] === 'oui') {
            previewLines.push(`URL inscription : ${this.formData["[urlInscription]"] || 'Non précisée'}`);
            previewLines.push(`Date limite : ${this.formData["[dateLimiteInscription]"] || 'Non précisée'}`);
        }

        // Met à jour l'aperçu avec les nouvelles données
        this.previewTarget.innerHTML = `
        <ul class="list-disc pl-5 space-y-1">
            ${previewLines.map(line => `<li>${line}</li>`).join('')}
        </ul>
    `;
    }

    // Récupère les données du formulaire
    getFormData() {
        const fd = new FormData(this.formTarget);
        const data = {};

        for (const [k, v] of fd.entries()) {
            const m = k.match(/^hackathon(.+)$/);
            const input = this.formTarget.querySelector(`[name="${k}"]`);

            if (!input || input.closest('section[hidden], div[hidden]')) continue;
            if (v === '' && input.type !== 'checkbox') continue;

            if (m) data[m[1]] = v;
        }

        const multi = this.formTarget.querySelector('input[name="hackathon[multiJours]"]');
        if (multi && !multi.closest('section[hidden], div[hidden]')) {
            data.multiJours = multi.checked;
        }

        return data;
    }

    // Fonction serialize pour récupérer toutes les données du formulaire
    serialize() {
        const fd = new FormData(this.formTarget);
        const data = {};

        for (const [k, v] of fd.entries()) {
            const m = k.match(/^hackathon(.+)$/);
            const input = this.formTarget.querySelector(`[name="${k}"]`);

            if (!input || input.closest('section[hidden], div[hidden]')) continue;
            if (v === '' && input.type !== 'checkbox') continue;

            if (m) data[m[1]] = v;
        }

        const multi = this.formTarget.querySelector('input[name="hackathon[multiJours]"]');
        if (multi && !multi.closest('section[hidden], div[hidden]')) {
            data.multiJours = multi.checked;
        }

        return data;
    }

    escape(str) {
        return String(str)
            .replaceAll('&','&amp;')
            .replaceAll('<','&lt;')
            .replaceAll('>','&gt;');
    }
}
