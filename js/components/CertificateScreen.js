import { store } from '../state.js';

export function CertificateScreen() {
    const { players } = store.getState();
    const container = document.createElement('div');
    container.className = 'w-full flex flex-col items-center space-y-6 animate-fade-in text-center';

    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    container.innerHTML = `
        <div class="relative w-full bg-white text-black p-8 rounded-lg shadow-2xl border-4 border-brand-gold overflow-hidden">
            <!-- Background Watermark -->
            <div class="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            </div>

            <!-- Certificate Content -->
            <div class="relative z-10 space-y-4">
                <h1 class="font-serif text-4xl font-bold uppercase tracking-widest text-brand-dark mb-6 border-b-2 border-black pb-2 inline-block">Certificate</h1>
                
                <p class="font-serif italic text-lg text-gray-600">This certifies that</p>
                
                <div class="font-serif text-3xl font-bold text-brand-red py-2">
                    ${players.hisName} & ${players.herName}
                </div>
                
                <p class="font-serif italic text-lg text-gray-600">Have completed The Love Proof.</p>
                
                <p class="text-sm font-sans text-gray-800 leading-relaxed max-w-xs mx-auto mt-4">
                    You have faced the fire of passion and emerged with an unbreakable bond. Your love is real. Your love is proven.
                </p>

                <div class="mt-8 pt-4 border-t border-gray-300 flex justify-between items-end text-xs font-serif text-gray-500 uppercase tracking-widest">
                    <div>
                        <div class="border-t border-black w-24 mb-1"></div>
                        Signature
                    </div>
                    <div>${date}</div>
                </div>
            </div>
        </div>

        <button onclick="window.print()" class="mt-8 px-6 py-3 bg-brand-gold text-black font-bold rounded-full shadow-lg hover:bg-yellow-400 transition-colors no-print">
            Print / Save as PDF
        </button>
        
        <p class="text-xs text-gray-500 mt-2">Screenshot this to keep it forever.</p>
    `;

    return container;
}
