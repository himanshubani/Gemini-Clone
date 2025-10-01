"use client";
import React, { useState } from "react";
import { Chatroom } from "../types";
import { useStore } from "../lib/store";
import { uid, sleep } from "../lib/utils";

export default function Composer({ chat }: { chat: Chatroom }) {
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [imgPreview, setImgPreview] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const { addMessage } = useStore();

  const sendMessage = async () => {
    if (!text.trim() && !imgPreview) return;
    setSending(true);
    const msg = {
      id: uid("u"),
      sender: "user" as const,
      text: text.trim() || undefined,
      image: imgPreview || undefined,
      createdAt: Date.now(),
    };
    addMessage(chat.id, msg);
    setText("");
    setImgPreview(null);

    setTyping(true);
    const thinkTime = 800 + Math.random() * 1600;
    await sleep(400);
    await sleep(thinkTime);

    const reply = {
      id: uid("g"),
      sender: "gemini" as const,
      text: `Gemini reply to: ${msg.text ? msg.text.slice(0, 120) : "[image]"}`,
      createdAt: Date.now(),
    };
    addMessage(chat.id, reply);
    setTyping(false);
    setSending(false);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setImgPreview(String(reader.result));
    reader.readAsDataURL(f);
  };

  return (
    <div>
      <div className="flex gap-2 items-start">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 p-2 rounded border dark:bg-gray-900"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />
        <input
          type="file"
          accept="image/*"
          id={`file-${chat.id}`}
          onChange={onFile}
          className="hidden"
        />
        <label
          htmlFor={`file-${chat.id}`}
          className="p-2 border rounded cursor-pointer"
        >
          📎
        </label>
        <button
          onClick={sendMessage}
          disabled={sending}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
      {imgPreview && (
        <div className="mt-2 flex gap-2 items-center">
          <img src={imgPreview} className="max-h-36 rounded" />
          <button
            onClick={() => setImgPreview(null)}
            className="text-sm text-red-500"
          >
            Remove
          </button>
        </div>
      )}
      <div className="mt-1 text-sm text-gray-400">
        {typing ? "Gemini is typing..." : ""}
      </div>
    </div>
  );
}
