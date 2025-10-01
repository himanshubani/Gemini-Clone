"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import MainPanel from "../components/MainPanel";
import AuthModal from "../components/AuthModal";
import { useStore } from "../lib/store";

export default function Page() {
  const { user, persistLoad } = useStore();
  const [loaded, setLoaded] = useState(false);

  // Load persisted user/chat data on mount
  useEffect(() => {
    persistLoad();
    setLoaded(true);
  }, []);

  // Show nothing until persistence is loaded
  if (!loaded) return null;

  // If user is not logged in, show OTP modal overlay
  if (!user) return <AuthModal />;

  // Logged-in UI
  return (
    <main className="max-w-6xl mx-auto p-4 grid grid-cols-12 gap-4">
      <div className="col-span-12 md:col-span-4 lg:col-span-3">
        <Sidebar />
      </div>
      <div className="col-span-12 md:col-span-8 lg:col-span-9">
        <MainPanel />
      </div>
    </main>
  );
}
