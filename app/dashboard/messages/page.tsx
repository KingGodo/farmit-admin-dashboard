"use client";

import Sidebar from "../../../components/Sidebar";

export default function MessagesPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-8 space-y-6">
        <h1 className="text-3xl font-bold text-green-700">Messages</h1>
        <p className="text-gray-600">Recent messages from farmers will appear here.</p>

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Messages list or chat interface will go here.</p>
        </div>
      </main>
    </div>
  );
}
