"use client";
import React, { useEffect } from "react";

export default function Toast({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose?: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(() => onClose && onClose(), 3500);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="fixed bottom-6 right-6 bg-gray-900/90 text-white p-3 rounded-md shadow-lg z-50">
      {children}
    </div>
  );
}
