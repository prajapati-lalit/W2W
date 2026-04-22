import { createContext, useContext, useReducer, useEffect } from 'react';
import { BADGES } from '../data/wasteData';

const AppContext = createContext(null);

const STORAGE_KEY = 'waste2worth_state';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // ignore
  }
  return null;
}

const initialState = {
  greenScore: 0,
  unlockedBadges: [],
  uploadHistory: [],
  currentResult: null,
  categoriesFound: [],
};

function getInitialState() {
  const saved = loadState();
  return saved ? { ...initialState, ...saved, currentResult: null } : initialState;
}

function checkBadges(state) {
  const newBadges = [];
  for (const badge of BADGES) {
    if (state.unlockedBadges.includes(badge.id)) continue;
    let earned = false;
    if (badge.uploadsNeeded > 0 && state.uploadHistory.length >= badge.uploadsNeeded) earned = true;
    if (badge.scoreNeeded > 0 && state.greenScore >= badge.scoreNeeded) earned = true;
    if (badge.allCategories && state.categoriesFound.length >= 7) earned = true;
    if (earned) newBadges.push(badge.id);
  }
  return newBadges;
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_UPLOAD': {
      const { category, confidence, imageUrl, rawLabel } = action.payload;
      const scoreGain = Math.round(10 + confidence * 10);
      const newHistory = [
        { category, confidence, imageUrl, rawLabel, date: new Date().toISOString(), scoreGain },
        ...state.uploadHistory,
      ].slice(0, 50); // keep last 50
      const newCategories = state.categoriesFound.includes(category)
        ? state.categoriesFound
        : [...state.categoriesFound, category];
      const newState = {
        ...state,
        greenScore: state.greenScore + scoreGain,
        uploadHistory: newHistory,
        categoriesFound: newCategories,
        currentResult: action.payload,
      };
      const newBadges = checkBadges(newState);
      return {
        ...newState,
        unlockedBadges: [...new Set([...state.unlockedBadges, ...newBadges])],
        newBadgeUnlocked: newBadges.length > 0 ? newBadges[newBadges.length - 1] : null,
      };
    }
    case 'SET_RESULT':
      return { ...state, currentResult: action.payload };
    case 'CLEAR_RESULT':
      return { ...state, currentResult: null };
    case 'CLEAR_NEW_BADGE':
      return { ...state, newBadgeUnlocked: null };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, getInitialState);

  // Persist to localStorage
  useEffect(() => {
    const { currentResult, newBadgeUnlocked, ...toSave } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
