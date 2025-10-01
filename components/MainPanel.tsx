"use client";
import React from "react";
import { useStore } from "../lib/store";
import ChatroomView from "./ChatroomView";

export default function MainPanel() {
  const { chatrooms, selectedId } = useStore();
  const chat = chatrooms.find((c: any) => c.id === selectedId) || chatrooms[0];

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm min-h-[60vh] flex flex-col">
      {!chat ? (
        <div className="flex-1 flex items-center justify-center text-gray-500">
          No chat selected
        </div>
      ) : (
        <ChatroomView chat={chat} />
      )}
    </div>
  );
}
