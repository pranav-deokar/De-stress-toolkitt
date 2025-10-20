import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AppState {
  currentStreak: number;
  todayActivities: number;
  totalActivities: number;
  lastActivity: string | null;
  journalEntries: JournalEntry[];
  currentMood: string | null;
}

interface JournalEntry {
  id: string;
  content: string;
  prompt: string;
  aiResponse: string;
  date: string;
  mood?: string;
}

type AppAction = 
  | { type: 'INCREMENT_ACTIVITY'; activity: string }
  | { type: 'SET_MOOD'; mood: string }
  | { type: 'ADD_JOURNAL_ENTRY'; entry: JournalEntry }
  | { type: 'UPDATE_STREAK'; streak: number };

const initialState: AppState = {
  currentStreak: 0,
  todayActivities: 0,
  totalActivities: 0,
  lastActivity: null,
  journalEntries: [],
  currentMood: null,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'INCREMENT_ACTIVITY':
      return {
        ...state,
        todayActivities: state.todayActivities + 1,
        totalActivities: state.totalActivities + 1,
        lastActivity: action.activity,
        currentStreak: state.todayActivities === 0 ? state.currentStreak + 1 : state.currentStreak,
      };
    case 'SET_MOOD':
      return {
        ...state,
        currentMood: action.mood,
      };
    case 'ADD_JOURNAL_ENTRY':
      return {
        ...state,
        journalEntries: [...state.journalEntries, action.entry],
      };
    case 'UPDATE_STREAK':
      return {
        ...state,
        currentStreak: action.streak,
      };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}