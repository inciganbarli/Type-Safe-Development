"use client";

import { SafetyLog } from "@/hooks/useClassroomChat";
import { Activity } from "lucide-react";

export default function SafetyMonitor({ logs }: { logs: SafetyLog[] }) {
  return (
    <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
      <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-3">
        <Activity size={20} className="text-blue-500" /> Safety Monitor
      </h2>
      {logs.length === 0 ? (
        <p className="text-sm text-gray-400 font-medium text-center py-4">No activity yet. Send a message to begin monitoring.</p>
      ) : (
        <ul className="space-y-2 max-h-52 overflow-y-auto">
          {logs.map((log, i) => (
            <li key={i} className="text-xs flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
              <span
                className={`px-2 py-0.5 rounded-full font-black text-white flex-shrink-0 ${
                  log.action === "SENT"
                    ? "bg-green-500"
                    : log.action === "FLAGGED"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              >
                {log.action}
              </span>
              <span className="text-gray-600 leading-relaxed break-all">
                &quot;{log.content.slice(0, 40)}&quot;
                {log.reason && <span className="text-red-500 font-bold"> — {log.reason}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
