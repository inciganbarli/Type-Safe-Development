"use client";

import { useState } from "react";
import { ChatMessage } from "@/lib/schemas";
import { isTeacher } from "@/lib/types";
import { ShieldCheck, AlertTriangle, CheckCircle } from "lucide-react";

export default function TeacherDashboard({ user, flaggedMessages }: { user: any; flaggedMessages: ChatMessage[] }) {
  const [reviewedIds, setReviewedIds] = useState<Set<string>>(new Set());
  const [approvedIds, setApprovedIds] = useState<Set<string>>(new Set());

  if (!isTeacher(user)) {
    return (
      <div className="bg-gray-50 border p-6 rounded-xl flex items-center justify-center text-gray-400 h-full">
        Only Teachers can view the moderation board.
      </div>
    );
  }

  const pendingMessages = flaggedMessages.filter((msg) => !reviewedIds.has(msg.id));

  const handleRemove = (id: string) => {
    setReviewedIds((prev) => new Set(prev).add(id));
  };

  const handleApprove = (id: string) => {
    setApprovedIds((prev) => new Set(prev).add(id));
    setReviewedIds((prev) => new Set(prev).add(id));
  };

  return (
    <div className="bg-red-50 border border-red-200 p-6 rounded-xl h-full flex flex-col">
      <h2 className="text-xl font-bold text-red-900 flex items-center gap-2 mb-4">
        <ShieldCheck /> Moderation Dashboard
      </h2>
      <div className="flex-1 overflow-y-auto">
        {pendingMessages.length === 0 ? (
          <p className="text-sm text-red-700 font-medium p-4 text-center">No flagged messages to review. The classroom is safe!</p>
        ) : (
          <ul className="space-y-3">
            {pendingMessages.map((msg) => (
              <li key={msg.id} className="bg-white p-4 rounded-lg shadow-sm border border-red-100">
                <div className="flex justify-between items-center text-sm font-medium text-gray-500 mb-2">
                  <span>{msg.sender.name} ({msg.language})</span>
                  <span className="flex items-center gap-1 text-red-500 bg-red-100 px-2 py-1 rounded-md text-xs">
                    <AlertTriangle size={14} /> Needs Action
                  </span>
                </div>
                <p className="text-gray-900 font-medium">&quot;{msg.content}&quot;</p>
                <div className="flex gap-2 mt-3 pt-3 border-t">
                  <button
                    onClick={() => handleRemove(msg.id)}
                    className="text-xs bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors font-bold"
                  >
                    Remove
                  </button>
                  <button
                    onClick={() => handleApprove(msg.id)}
                    className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-200 transition-colors font-bold"
                  >
                    Approve
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {approvedIds.size > 0 && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700 text-xs font-bold">
            <CheckCircle size={14} /> {approvedIds.size} message(s) approved
          </div>
        )}
      </div>
    </div>
  );
}
