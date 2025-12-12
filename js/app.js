import { store } from './state.js';
import { WelcomeScreen } from './components/WelcomeScreen.js';
import { NameEntry } from './components/NameEntry.js';
import { RulesScreen } from './components/RulesScreen.js';
import { PrepScreen } from './components/PrepScreen.js';
import { GameScreen } from './components/GameScreen.js';
import { CertificateScreen } from './components/CertificateScreen.js';

// Core Application Logic
class App {
    constructor() {
        this.root = document.getElementById('main-content');
        this.init();
    }

    init() {
        // Subscribe to state changes
        store.subscribe((state) => {
            this.render(state);
        });

        // Initial render
        this.render(store.getState());
    }

    render(state) {
        // Clear current content
        this.root.innerHTML = '';

        // Simple Router based on 'step'
        let component;
        switch (state.step) {
            case 'WELCOME':
                component = WelcomeScreen();
                break;
            case 'NAMES':
                component = NameEntry();
                break;
            case 'RULES':
                component = RulesScreen();
                break;
            case 'PREP':
                component = PrepScreen();
                break;
            case 'GAME':
                component = GameScreen();
                break;
            case 'CERTIFICATE':
                component = CertificateScreen();
                break;
            default:
                component = WelcomeScreen();
        }

        if (component) {
            this.root.appendChild(component);
        }
    }
}

// Initialize App when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
