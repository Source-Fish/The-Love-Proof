import { store } from '../state.js';
import { SFX } from '../sfx.js';

export function WelcomeScreen() {
    const container = document.createElement('div');
    container.className = 'flex flex-col items-center text-center space-y-6 md:space-y-8 animate-fade-in py-2';

    // 1. Icon/Visual
    const heartIcon = document.createElement('div');
    heartIcon.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="#991b1b" stroke="#7f1d1d" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="drop-shadow-[0_0_15px_rgba(153,27,27,0.6)] animate-pulse-slow">
            <path d="M19 14c1.49-1.28 3.6-2.54 3.6-5.36a5.36 5.36 0 0 0-5.36-5.36c-2.4 0-4.08 1.4-5.24 3.6C10.74 4.6 9.06 3.2 6.66 3.2a5.36 5.36 0 0 0-5.36 5.36c0 2.82 2.11 4.08 3.6 5.36l7.1 7.1 7.1-7.1z"></path>
        </svg>
    `;

    // 2. Headline
    const headline = document.createElement('h1');
    headline.className = 'font-serif text-4xl md:text-5xl font-bold tracking-tight text-white';
    headline.innerHTML = `The <span class="text-brand-crimson">Love</span> Proof`;

    // 3. Body Text
    const bodyText = document.createElement('div');
    bodyText.className = 'space-y-4 text-gray-300 font-light leading-relaxed max-w-sm';
    bodyText.innerHTML = `
        <p>Love isn't just a word. It's a promise, an action, a test of vulnerability.</p>
        <p class="text-brand-gold/90 font-medium">Are you ready to prove it?</p>
        <p class="text-sm opacity-80">This journey will test your boundaries and ignite your passions. There is no turning back.</p>
    `;

    // 4. Action Button
    const button = document.createElement('button');
    button.className = `
        group relative px-8 py-4 bg-transparent overflow-hidden rounded-full 
        border border-brand-red/50 text-white shadow-[0_0_20px_rgba(127,29,29,0.3)]
        hover:shadow-[0_0_30px_rgba(153,27,27,0.6)] hover:border-brand-red transition-all duration-500 ease-out
        mt-4
    `;
    button.innerHTML = `
        <div class="absolute inset-0 w-0 bg-gradient-to-r from-brand-red to-brand-crimson transition-all duration-[250ms] ease-out group-hover:w-full opacity-20"></div>
        <span class="relative z-10 font-serif italic text-lg tracking-wide group-hover:tracking-wider transition-all">I'm Ready to Prove It</span>
    `;

    // Event Listener
    button.addEventListener('click', () => {
        SFX.init(); // Important to unlock AudioContext
        SFX.click();
        store.setGameStep('NAMES');
    });

    // Assemble
    container.appendChild(heartIcon);
    container.appendChild(headline);
    container.appendChild(bodyText);
    container.appendChild(button);

    return container;
}
