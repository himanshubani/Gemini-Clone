"use client";
import React, { useEffect, useState } from "react";
import { useStore } from "../lib/store";

export default function Sidebar() {
  const {
    user,
    login,
    logout,
    chatrooms,
    addChatroom,
    deleteChatroom,
    selectedId,
    selectChatroom,
    dark,
    setDark,
    persistLoad,
  } = useStore();

  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(chatrooms);
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");

  // Load persisted data and theme on mount
  useEffect(() => {
    persistLoad();

    // Apply dark mode from Zustand state or localStorage
    const saved = localStorage.getItem("theme") === "dark";
    setDark(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  // Update filtered chatrooms
  useEffect(
    () =>
      setFiltered(
        chatrooms.filter((c: { id: string; title: string }) =>
          c.title.toLowerCase().includes(search.toLowerCase())
        )
      ),
    [search, chatrooms]
  );

  // Update <html> class and persist theme whenever dark changes
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <aside className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm sticky top-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="font-bold">Gemini Chat</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Conversations
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <button
            title="Toggle theme"
            onClick={() => setDark(!dark)}
            className="p-2 rounded bg-gray-100 dark:bg-gray-700"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>

      <div className="mb-3">
        <input
          aria-label="Search chats"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 rounded border dark:bg-gray-900"
        />
      </div>

      <div className="space-y-2 mb-3 max-h-80 overflow-auto">
        {filtered.map((c: { id: string; title: string }) => (
          <div
            key={c.id}
            className={`p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 flex justify-between items-center ${
              selectedId === c.id ? "ring-2 ring-blue-400" : ""
            }`}
          >
            <button
              className="text-left flex-1"
              onClick={() => selectChatroom(c.id)}
            >
              {c.title}
            </button>
            <div className="flex gap-2 ml-2">
              <button
                aria-label="Delete chat"
                onClick={() => deleteChatroom(c.id)}
                className="text-red-500 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div>
        {!creating ? (
          <button
            onClick={() => setCreating(true)}
            className="w-full bg-blue-600 text-white p-2 rounded"
          >
            Create
          </button>
        ) : (
          <div className="flex gap-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 p-2 rounded border dark:bg-gray-900"
              placeholder="Chat title"
            />
            <button
              onClick={() => {
                if (title.trim()) {
                  addChatroom(title.trim());
                  setTitle("");
                  setCreating(false);
                }
              }}
              className="bg-green-600 text-white px-3 rounded"
            >
              Add
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
        {user ? (
          <div>
            <div>
              Signed in:{" "}
              <strong>
                {user.country} {user.phone}
              </strong>
            </div>
            <button
              onClick={() => logout()}
              className="text-sm text-red-500 mt-2"
            >
              Sign out
            </button>
          </div>
        ) : (
          <div>
            <div className="text-gray-600">Not signed in</div>
          </div>
        )}
      </div>
    </aside>
  );
}
