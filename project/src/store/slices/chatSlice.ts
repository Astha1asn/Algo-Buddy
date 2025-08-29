import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: number;
  language?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

interface ChatState {
  currentSession: ChatSession | null;
  history: ChatSession[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ChatState = {
  currentSession: null,
  history: [],
  isLoading: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    createNewSession: (state) => {
      const newSession: ChatSession = {
        id: uuidv4(),
        title: 'New Chat',
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      state.currentSession = newSession;
    },
    addMessage: (state, action: PayloadAction<Omit<Message, 'id' | 'timestamp'>>) => {
      if (state.currentSession) {
        const message: Message = {
          id: uuidv4(),
          timestamp: Date.now(),
          ...action.payload,
        };
        state.currentSession.messages.push(message);
        state.currentSession.updatedAt = Date.now();
        
        // Update title based on first user message
        if (action.payload.isUser && state.currentSession.messages.length === 1) {
          state.currentSession.title = action.payload.text.slice(0, 50) + (action.payload.text.length > 50 ? '...' : '');
        }
      }
    },
    saveCurrentSession: (state) => {
      if (state.currentSession && state.currentSession.messages.length > 0) {
        const existingIndex = state.history.findIndex(session => session.id === state.currentSession!.id);
        if (existingIndex !== -1) {
          state.history[existingIndex] = { ...state.currentSession };
        } else {
          state.history.unshift({ ...state.currentSession });
        }
      }
    },
    loadSession: (state, action: PayloadAction<string>) => {
      const session = state.history.find(s => s.id === action.payload);
      if (session) {
        state.currentSession = { ...session };
      }
    },
    deleteSession: (state, action: PayloadAction<string>) => {
      state.history = state.history.filter(session => session.id !== action.payload);
      if (state.currentSession?.id === action.payload) {
        state.currentSession = null;
      }
    },
    clearAllHistory: (state) => {
      state.history = [];
      state.currentSession = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  createNewSession,
  addMessage,
  saveCurrentSession,
  loadSession,
  deleteSession,
  clearAllHistory,
  setLoading,
  setError,
} = chatSlice.actions;

export default chatSlice.reducer;