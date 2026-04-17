import React from "react";

export default function Toast({ type="info", message="", onClose }) {
  if (!message) return null;
  const styles = {
    info: "bg-zinc-900 text-white",
    success: "bg-emerald-600 text-white",
    error: "bg-rose-600 text-white",
    warn: "bg-amber-500 text-black",
  };
  return (
    <div className="fixed top-20 right-4 z-[999]">
      <div className={"px-4 py-3 rounded-2xl shadow-lg text-sm font-semibold " + (styles[type] || styles.info)}>
        <div className="flex items-center gap-3">
          <span className="max-w-[320px]">{message}</span>
          <button className="opacity-80 hover:opacity-100" onClick={onClose}>✕</button>
        </div>
      </div>
    </div>
  );
}
