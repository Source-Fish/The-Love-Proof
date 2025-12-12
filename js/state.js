
// Initial State
const initialState = {
    step: 'WELCOME', // WELCOME, NAMES, RULES, PREP, GAME, CERTIFICATE
    players: {
        hisName: '',
        herName: ''
    },
    game: {
        currentDareIndex: 0,
        turnStage: 'HIDDEN', // HIDDEN, REVEALED
        isTimerRunning: false,
        timeLeft: 0
    }
};

class Store {
    constructor(initialState) {
        this.state = new Proxy(initialState, {
            set: (target, property, value) => {
                target[property] = value;
                this.notify();
                return true;
            }
        });
        this.listeners = [];
    }

    // Get current state
    getState() {
        return this.state;
    }

    // Update specific parts of state
    setState(updates) {
        Object.assign(this.state, updates);
        // Deep merge for nested objects if needed, but simple assignment works for top-level keys
        // For nested, we might need a more robust approach, but let's keep it simple for now.
        // If updating nested 'players', pass the whole players object or handle it manually.
    }

    setPlayerNames(his, her) {
        this.state.players = { hisName: his, herName: her };
        // Trigger manually since we assigned to a property of the proxy target, 
        // but if 'players' is an object, the proxy is shallow. 
        // Re-assigning key works.
        this.notify();
    }

    setGameStep(step) {
        this.state.step = step;
        this.notify(); // Explicit notify to be safe
    }

    // Subscribe to changes
    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    }
}

export const store = new Store(initialState);
