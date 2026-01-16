import { store } from '../state.js';
import { daress } from '../data.js';
import { SFX } from '../sfx.js';

export function GameScreen() {
    const state = store.getState();
    const { players, game } = state;
    const { currentDareIndex, turnStage } = game;

    // Check for Game Over
    if (currentDareIndex >= daress.length) {
        setTimeout(() => store.setGameStep('CERTIFICATE'), 0);
        return document.createElement('div');
    }

    const currentDare = daress[currentDareIndex];
    const container = document.createElement('div');
    container.className = 'w-full flex flex-col items-center animate-fade-in text-center';

    const getActivePlayer = () => {
        if (currentDare.turn === 'his') return players.hisName;
        if (currentDare.turn === 'her') return players.herName;
        return `${players.hisName} & ${players.herName}`;
    };

    if (turnStage === 'HIDDEN') {
        container.innerHTML = `
            <div class="space-y-6 pt-10">
                <div class="text-6xl animate-pulse">🔒</div>
                <h2 class="font-serif text-2xl font-bold text-white">Pass the phone to <span class="text-brand-gold">${getActivePlayer()}</span></h2>
                <p class="text-sm text-gray-400">Do not reveal the screen until it is in their hands.</p>
                <button id="revealBtn" class="mt-8 px-8 py-3 bg-white/10 border border-white/20 rounded-full text-white hover:bg-brand-red hover:border-brand-red transition-all">
                    I am ${getActivePlayer()}
                </button>
            </div>
        `;

        container.querySelector('#revealBtn').onclick = () => {
            SFX.init();
            SFX.click();
            store.setState({
                game: { ...game, turnStage: 'REVEALED' }
            });
        };
    } else if (turnStage === 'REVEALED') {
        // --- STAGE 2: REVEALED ---
        const contentHTML = currentDare.content(players.hisName, players.herName);

        container.innerHTML = `
            <div class="w-full space-y-6">
                <!-- Header -->
                <div class="border-b border-white/10 pb-4">
                    <h3 class="font-serif text-xl text-brand-gold italic">${currentDare.title}</h3>
                    <p class="text-xs text-gray-500 uppercase tracking-widest mt-1">Dare ${currentDareIndex + 1} of ${daress.length}</p>
                </div>

                <!-- Content -->
                <div class="text-left text-gray-200 text-sm leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5 shadow-inner max-h-[40vh] overflow-y-auto custom-scrollbar">
                    ${contentHTML}
                </div>

                <!-- Timer Section -->
                <div id="timerContainer" class="hidden flex flex-col items-center justify-center py-4 bg-black/30 rounded-lg">
                     <span class="text-4xl font-mono text-brand-red font-bold animate-pulse" id="timerDisplay">00:00</span>
                </div>

                <!-- Action Button -->
                <button id="actionBtn" class="w-full py-4 bg-brand-red text-white font-bold rounded-xl shadow-lg hover:shadow-brand-red/40 transition-all">
                    Start Timer
                </button>

                <!-- Dev Mode Skip -->
                <button id="devSkipBtn" class="hidden w-full mt-2 py-2 bg-gray-800 text-gray-400 text-xs font-mono rounded-lg border border-dashed border-gray-600 hover:text-white hover:border-white transition-all">
                    [DEV MODE: SKIP TIMER]
                </button>
            </div>
        `;

        const actionBtn = container.querySelector('#actionBtn');
        const devSkipBtn = container.querySelector('#devSkipBtn');
        const timerContainer = container.querySelector('#timerContainer');
        const timerDisplay = container.querySelector('#timerDisplay');

        // Checks
        const isDevMode = new URLSearchParams(window.location.search).has('dev');
        if (isDevMode && currentDare.timer) {
            devSkipBtn.classList.remove('hidden');
            devSkipBtn.onclick = () => {
                if (timerInterval) clearInterval(timerInterval);
                timerFinished();
            };
        }

        let timerInterval;
        let timeLeft = currentDare.timer;

        if (!currentDare.timer) {
            actionBtn.textContent = "Task Complete";
            actionBtn.onclick = () => {
                SFX.click();
                completeTurn();
            };
        } else {
            // Auto-start timer immediately
            startTimer();
        }

        function startTimer() {
            actionBtn.style.display = 'none';
            timerContainer.classList.remove('hidden');
            timerContainer.classList.add('flex');
            updateDisplay();

            timerInterval = setInterval(() => {
                timeLeft--;
                updateDisplay();

                // Audio/Haptic Effects
                if (timeLeft <= 10 && timeLeft > 0) {
                    SFX.heartbeat();
                    timerDisplay.classList.add('text-brand-crimson', 'scale-110');
                    setTimeout(() => timerDisplay.classList.remove('scale-110'), 200);
                }

                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    timerFinished();
                }
            }, 1000);
        }

        function updateDisplay() {
            const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
            const s = (timeLeft % 60).toString().padStart(2, '0');
            timerDisplay.textContent = `${m}:${s}`;
        }

        function timerFinished() {
            SFX.success();
            timerDisplay.classList.remove('text-brand-red', 'text-brand-crimson');
            timerDisplay.classList.add('text-green-500');

            actionBtn.textContent = "Task Complete";
            actionBtn.style.display = 'block';
            actionBtn.classList.replace('bg-brand-red', 'bg-green-600');
            actionBtn.onclick = () => {
                SFX.click();
                completeTurn();
            };
        }

        function completeTurn() {
            store.setState({
                game: {
                    ...game,
                    currentDareIndex: currentDareIndex + 1,
                    turnStage: 'HIDDEN'
                }
            });
        }
    }

    return container;
}
