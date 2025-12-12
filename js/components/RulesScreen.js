import { store } from '../state.js';

export function RulesScreen() {
    const { players } = store.getState();
    const container = document.createElement('div');
    container.className = 'w-full h-full flex flex-col space-y-4 animate-fade-in p-2 pb-0';

    // Header
    const header = document.createElement('div');
    header.className = 'text-center shrink-0';
    header.innerHTML = `
        <h2 class="font-serif text-3xl font-bold text-gradient-gold">The Sacred Pact</h2>
    `;

    // Intro Text
    const intro = document.createElement('div');
    intro.className = 'text-gray-300 text-center font-light leading-relaxed text-sm shrink-0';
    intro.innerHTML = `
        <p><span class="text-brand-gold font-medium">${players.hisName}</span> & <span class="text-brand-gold font-medium">${players.herName}</span></p>
        <p class="text-xs opacity-70 mt-1">Read the rules below to accept.</p>
    `;

    // Rules List - Flexible height
    const rulesList = document.createElement('div');
    rulesList.className = 'flex-1 overflow-y-auto custom-scrollbar space-y-3 min-h-0 bg-white/5 rounded-lg p-2 border border-white/5';

    const rules = [
        { title: "No Turning Back", text: "Quitting is cheating. True love doesn't hesitate." },
        { title: "Pass The Phone", text: "Read your dare silently, perform it, then pass the phone back." },
        { title: "Total Vulnerability", text: "Leave shyness at the door." },
        { title: "The Consequence", text: "The one who quits admits they cannot be trusted." },
        { title: "Secrets", text: "Do not tell your partner what your dare is beforehand." }
    ];

    rules.forEach((rule, idx) => {
        const item = document.createElement('div');
        item.className = 'flex gap-3 text-left p-2 rounded bg-white/5 border border-white/5';
        item.innerHTML = `
            <span class="text-brand-red font-serif font-bold text-lg">${idx + 1}</span>
            <div>
                <h4 class="text-white font-medium text-sm text-brand-goldLight">${rule.title}</h4>
                <p class="text-gray-400 text-xs leading-snug">${rule.text}</p>
            </div>
        `;
        rulesList.appendChild(item);
    });

    // Buttons - Fixed at bottom
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'shrink-0 pt-2 space-y-2';
    buttonContainer.innerHTML = `
        <button id="acceptPact" class="w-full py-3 bg-brand-red hover:bg-brand-crimson rounded-xl text-white font-serif tracking-wide shadow-lg transition-transform active:scale-95 text-sm md:text-base">
            We Accept the Pact
        </button>
        <button id="rejectPact" class="w-full py-2 bg-transparent text-gray-500 text-xs hover:text-gray-300 transition-colors">
            We're Not Ready
        </button>
    `;

    // Event Listeners
    buttonContainer.querySelector('#acceptPact').onclick = () => store.setGameStep('PREP');
    buttonContainer.querySelector('#rejectPact').onclick = () => alert("Then leave.");

    // Assemble
    container.appendChild(header);
    container.appendChild(intro);
    container.appendChild(rulesList);
    container.appendChild(buttonContainer);

    return container;
}
