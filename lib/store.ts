"use client";

import { create } from "zustand";
import { Chatroom, Message } from "../types";
import produce from "immer";

// -------------------
// Store Types
// -------------------
interface User {
  phone: string;
  country: string;
}

interface Store {
  user: User | null;
  chatrooms: Chatroom[];
  selectedId?: string;
  dark: boolean;

  // Actions
  setDark: (d: boolean) => void;
  login: (user: User) => void;
  logout: () => void;

  addChatroom: (title: string) => Chatroom;
  deleteChatroom: (id: string) => void;
  selectChatroom: (id?: string) => void;

  addMessage: (chatId: string, msg: Message) => void;
  prependMessages: (chatId: string, msgs: Message[]) => void;

  persistLoad: () => void;
}

// -------------------
// Zustand Store
// -------------------
export const useStore = create<Store>((set, get) => ({
  user: null,
  chatrooms: [],
  selectedId: undefined,
  dark: false,

  // -------------------
  // Theme
  // -------------------
  setDark: (d) => {
    set({ dark: d });
    localStorage.setItem("gemini_dark", JSON.stringify(d));
  },

  // -------------------
  // User
  // -------------------
  login: (userObj) => {
    set({ user: userObj });
    localStorage.setItem("gemini_user", JSON.stringify(userObj));
  },
  logout: () => {
    set({ user: null, selectedId: undefined });
    localStorage.removeItem("gemini_user");
  },

  // -------------------
  // Chatrooms
  // -------------------
  addChatroom: (title) => {
    const chat: Chatroom = {
      id: uid("chat"),
      title,
      messages: [],
      createdAt: Date.now(),
    };
    set(
      produce((s: Store) => {
        s.chatrooms.unshift(chat);
        localStorage.setItem("gemini_chatrooms", JSON.stringify(s.chatrooms));
      })
    );
    return chat;
  },

  deleteChatroom: (id) => {
    set(
      produce((s: Store) => {
        s.chatrooms = s.chatrooms.filter((c) => c.id !== id);
        if (s.selectedId === id) s.selectedId = undefined;
        localStorage.setItem("gemini_chatrooms", JSON.stringify(s.chatrooms));
      })
    );
  },

  selectChatroom: (id) => set({ selectedId: id }),

  // -------------------
  // Messages
  // -------------------
  addMessage: (chatId, msg) => {
    set(
      produce((s: Store) => {
        const chat = s.chatrooms.find((c) => c.id === chatId);
        if (chat) {
          chat.messages.push(msg);
          localStorage.setItem("gemini_chatrooms", JSON.stringify(s.chatrooms));
        }
      })
    );
  },

  prependMessages: (chatId, msgs) => {
    set(
      produce((s: Store) => {
        const chat = s.chatrooms.find((c) => c.id === chatId);
        if (chat) {
          chat.messages = [...msgs, ...chat.messages];
          localStorage.setItem("gemini_chatrooms", JSON.stringify(s.chatrooms));
        }
      })
    );
  },

  // -------------------
  // Load persisted state
  // -------------------
  persistLoad: () => {
    try {
      const rawUser = localStorage.getItem("gemini_user");
      const rawChats = localStorage.getItem("gemini_chatrooms");
      const rawDark = localStorage.getItem("gemini_dark");

      if (rawUser) set({ user: JSON.parse(rawUser) });
      if (rawChats) set({ chatrooms: JSON.parse(rawChats) });
      if (rawDark) set({ dark: JSON.parse(rawDark) });
    } catch (e) {
      console.warn("Failed to load persisted store", e);
    }
  },
}));

// -------------------
// Helper UID generator
// -------------------
function uid(prefix = "") {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}-${prefix}`;
}
