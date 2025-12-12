import { store } from '../state.js';

export function NameEntry() {
    const container = document.createElement('div');
    container.className = 'w-full flex flex-col items-center space-y-4 md:space-y-6 animate-fade-in py-2';

    // Header
    const header = document.createElement('div');
    header.className = 'text-center space-y-2';
    header.innerHTML = `
        <h2 class="font-serif text-3xl font-bold text-white">Who's Playing?</h2>
        <p class="text-sm text-gray-400 font-light">Enter the names of the two souls taking the test.</p>
    `;

    // Form Container
    const form = document.createElement('div');
    form.className = 'w-full space-y-5';

    // Inputs
    const createInput = (placeholder, id) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'relative group';
        wrapper.innerHTML = `
            <input type="text" id="${id}" placeholder="${placeholder}" 
                class="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                autocomplete="off"
            >
            <div class="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"></div>
        `;
        return wrapper;
    };

    const hisInputWrapper = createInput("His Name", "hisName");
    const herInputWrapper = createInput("Her Name", "herName");

    // Button
    const buttonWrapper = document.createElement('div');
    buttonWrapper.className = 'pt-4';
    buttonWrapper.innerHTML = `
        <button id="submitNames" class="w-full py-4 bg-gradient-to-r from-brand-red to-brand-crimson rounded-xl text-white font-serif tracking-wider shadow-lg shadow-brand-red/20 hover:shadow-brand-red/40 hover:scale-[1.02] transition-all duration-300 opacity-50 cursor-not-allowed text-lg">
            Begin The Pact
        </button>
    `;

    form.appendChild(hisInputWrapper);
    form.appendChild(herInputWrapper);
    form.appendChild(buttonWrapper);

    // Validation & State Update
    const hisInput = hisInputWrapper.querySelector('input');
    const herInput = herInputWrapper.querySelector('input');
    const btn = buttonWrapper.querySelector('button');

    const checkInputs = () => {
        const his = hisInput.value.trim();
        const her = herInput.value.trim();
        if (his && her) {
            btn.classList.remove('opacity-50', 'cursor-not-allowed');
            btn.disabled = false;
        } else {
            btn.classList.add('opacity-50', 'cursor-not-allowed');
            btn.disabled = true;
        }
    };

    hisInput.addEventListener('input', checkInputs);
    herInput.addEventListener('input', checkInputs);

    btn.addEventListener('click', () => {
        if (!btn.disabled) {
            store.setPlayerNames(hisInput.value.trim(), herInput.value.trim());
            store.setGameStep('RULES');
        }
    });

    // Assemble
    container.appendChild(header);
    container.appendChild(form);

    return container;
}
