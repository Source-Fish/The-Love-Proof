
// Initial State
const defaultState = {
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

// Load from localStorage or use default
const savedState = localStorage.getItem('tlp_state');
const initialState = savedState ? JSON.parse(savedState) : defaultState;

class Store {
    constructor(initialState) {
        this.state = new Proxy(initialState, {
            set: (target, property, value) => {
                target[property] = value;
                this.notify();
                this.persist(); // Save on every change
                return true;
            }
        });
        this.listeners = [];
    }

    persist() {
        localStorage.setItem('tlp_state', JSON.stringify(this.state));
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
