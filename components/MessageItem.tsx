"use client";
import React, { useState } from "react";
import { Message } from "../types";

export default function MessageItem({ m }: { m: Message }) {
  const isUser = m.sender === "user";
  const [copied, setCopied] = useState(false);

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] p-2 rounded-md ${
          isUser ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700"
        } relative group`}
      >
        {m.text && <div className="whitespace-pre-wrap">{m.text}</div>}
        {m.image && (
          <img src={m.image} alt="upload" className="mt-2 max-h-48 rounded" />
        )}
        <div className="text-xs text-gray-400 mt-1 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <span>{new Date(m.createdAt).toLocaleTimeString()}</span>
          <div className="flex gap-2 items-center">
            <button
              title="Copy"
              onClick={() => {
                navigator.clipboard.writeText(m.text || "");
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              }}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
