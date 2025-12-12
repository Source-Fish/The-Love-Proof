import { store } from '../state.js';

export function PrepScreen() {
    const { players } = store.getState();
    const container = document.createElement('div');
    container.className = 'w-full flex flex-col space-y-6 animate-fade-in text-center';

    // Header
    container.innerHTML = `
        <h2 class="font-serif text-3xl font-bold text-white">The Sanctuary</h2>
        <p class="text-sm text-gray-400 font-light">Prepare your environment. Your room is your world for the next hour.</p>
    `;

    // Checklist
    const checklistDiv = document.createElement('div');
    checklistDiv.className = 'grid grid-cols-2 gap-3 my-4';

    const items = ["A Bed", "A Chair", "Lubricant", "A Blanket", "Privacy", "Desire"];
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'bg-white/5 border border-white/10 rounded-lg py-2 px-1 text-xs text-gray-300 flex items-center justify-center gap-2 cursor-pointer hover:bg-white/10 transition-colors';
        div.innerHTML = `<span class="w-2 h-2 rounded-full border border-brand-gold"></span> ${item}`;
        div.onclick = function () {
            const span = this.querySelector('span');
            span.classList.toggle('bg-brand-gold');
        };
        checklistDiv.appendChild(div);
    });

    // The Unveiling Instructions
    const unveiling = document.createElement('div');
    unveiling.className = 'bg-brand-red/10 border border-brand-red/30 p-4 rounded-xl text-left space-y-3';
    unveiling.innerHTML = `
        <h3 class="font-serif text-lg font-bold text-brand-gold mb-2">The Unveiling</h3>
        <p class="text-sm text-gray-300 leading-relaxed">
            Before we begin, you must remove all barriers.<br><br>
            1. <b>${players.herName}</b>, remove all of <b>${players.hisName}</b>'s clothes.<br>
            2. <b>${players.hisName}</b>, remove all of <b>${players.herName}</b>'s clothes.
        </p>
        <p class="text-xs text-brand-red italic mt-2">Do not proceed until you are both completely naked.</p>
    `;

    // Start Button
    const btn = document.createElement('button');
    btn.className = `
        w-full mt-4 py-4 bg-gradient-to-r from-brand-gold to-yellow-600 rounded-xl 
        text-brand-dark font-bold font-serif uppercase tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.4)]
        hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] hover:scale-[1.02] transition-all
    `;
    btn.innerText = "We Are Ready. Begin.";
    btn.onclick = () => {
        store.setGameStep('GAME');
    };

    container.appendChild(checklistDiv);
    container.appendChild(unveiling);
    container.appendChild(btn);

    return container;
}
