// Import necessary hooks and functions from React.
import { useContext, useReducer, createContext, useEffect } from "react";
import storeReducer, { initialStore } from "../store"  // Import the reducer and the initial state.

// Create a context to hold the global state of the application
// We will call this global state the "store" to avoid confusion while using local states
const StoreContext = createContext()

// Define a provider component that encapsulates the store and warps it in a context provider to 
// broadcast the information throught all the app pages and components.
export function StoreProvider({ children }) {
    // Initialize reducer with the initial state.
    // Try to load persisted contacts from localStorage to preserve data across reloads
    const persisted = typeof window !== 'undefined' ? localStorage.getItem('contacts') : null;
    const initial = persisted ? { contacts: JSON.parse(persisted) } : initialStore();
    const [store, dispatch] = useReducer(storeReducer, initial)
    // Provide the store and dispatch method to all child components.
    // Persist contacts to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem('contacts', JSON.stringify(store.contacts));
        } catch (e) {
            console.warn('No fue posible persistir contactos en localStorage', e);
        }
    }, [store.contacts]);

    return <StoreContext.Provider value={{ store, dispatch }}>
        {children}
    </StoreContext.Provider>
}

// Custom hook to access the global state and dispatch function.
export default function useGlobalReducer() {
    const { dispatch, store } = useContext(StoreContext)
    return { dispatch, store };
}