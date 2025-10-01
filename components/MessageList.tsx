"use client";
import React, { useEffect, useRef, useState } from "react";
import { Chatroom } from "../types";
import MessageItem from "./MessageItem";

export default function MessageList({ chat }: { chat: Chatroom }) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (!listRef.current) return;
    if (autoScroll) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [chat.messages.length]);

  return (
    <div ref={listRef} className="max-h-[40vh] overflow-auto p-2 space-y-2">
      {chat.messages.length === 0 && (
        <div className="text-center text-gray-400">
          No messages here — start the conversation
        </div>
      )}
      {chat.messages.map((m) => (
        <MessageItem key={m.id} m={m} />
      ))}
    </div>
  );
}
