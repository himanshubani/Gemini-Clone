"use client";
import React, { useState } from "react";
import { Chatroom } from "../types";
import MessageList from "./MessageList";
import Composer from "./Composer";
import { useStore } from "../lib/store";
import { sleep, uid } from "../lib/utils";

export default function ChatroomView({ chat }: { chat: Chatroom }) {
  const { prependMessages, addMessage } = useStore();
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [page, setPage] = useState(1);

  const loadOlder = async () => {
    setLoadingOlder(true);
    await sleep(700);
    const msgs = Array.from({ length: 20 }).map((_, i) => ({
      id: uid("old"),
      sender: Math.random() > 0.5 ? "gemini" : "user",
      text: `Older message ${(page - 1) * 20 + i + 1}`,
      createdAt: Date.now() - (page + i + 1) * 3600000,
    }));
    //@ts-ignore
    prependMessages(chat.id, msgs);
    setPage((p) => p + 1);
    setLoadingOlder(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b pb-3 mb-3">
        <div>
          <h3 className="font-semibold">{chat.title}</h3>
          <div className="text-sm text-gray-500">
            {chat.messages.length} messages
          </div>
        </div>
        <div className="text-sm text-gray-400">
          {new Date(chat.createdAt).toLocaleString()}
        </div>
      </div>

      <div
        className="flex-1 overflow-auto p-2 rounded-lg bg-gray-50 dark:bg-gray-900"
        style={{ minHeight: 300 }}
      >
        <div className="space-y-3">
          <div className="flex justify-center">
            <button
              onClick={loadOlder}
              disabled={loadingOlder}
              className="text-xs text-gray-500"
            >
              {loadingOlder ? "Loading..." : "Load older messages"}
            </button>
          </div>

          <MessageList chat={chat} />
        </div>
      </div>

      <div className="mt-3">
        <Composer chat={chat} />
      </div>
    </div>
  );
}
