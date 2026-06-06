"use client";

import { useState } from "react";

export default function ActivitySection() {
  const [showActivities, setShowActivities] = useState(true);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">
        Recent Activity
      </h2>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        onClick={() => setShowActivities(!showActivities)}
      >
        {showActivities ? "Hide Activities" : "Show Activities"}
      </button>

      {showActivities && (
        <ul>
          <li>Completed React Module</li>
          <li>Started Next.js Course</li>
          <li>Finished Tailwind Lesson</li>
        </ul>
      )}
    </div>
  );
}