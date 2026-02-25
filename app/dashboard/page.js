"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import Card from "@/components/Card";

export default function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEntries() {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("entries")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) setEntries(data);
      setLoading(false);
    }

    loadEntries();
  }, []);

  const categoryCount = entries.reduce((acc, entry) => {
    acc[entry.category] = (acc[entry.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <Card title="Total Records">
          <p className="text-4xl font-bold text-blue-500">{entries.length}</p>
          <p className="text-gray-500 text-sm mt-1">entries so far</p>
        </Card>
        <Card title="This Week">
          <p className="text-4xl font-bold text-green-500">
            {
              entries.filter((e) => {
                const week = new Date();
                week.setDate(week.getDate() - 7);
                return new Date(e.created_at) > week;
              }).length
            }
          </p>
          <p className="text-gray-500 text-sm mt-1">new this week</p>
        </Card>
        <Card title="Categories">
          <p className="text-4xl font-bold text-purple-500">
            {Object.keys(categoryCount).length}
          </p>
          <p className="text-gray-500 text-sm mt-1">unique categories</p>
        </Card>
      </div>

      <Card title="Recent Entries">
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : entries.length === 0 ? (
          <p className="text-gray-500">
            No entries yet. Go to Data Entry to add some.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-gray-200">
                <th className="pb-3 text-gray-600 font-medium">Name</th>
                <th className="pb-3 text-gray-600 font-medium">Email</th>
                <th className="pb-3 text-gray-600 font-medium">Category</th>
                <th className="pb-3 text-gray-600 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 text-gray-800">{entry.name}</td>
                  <td className="py-3 text-gray-600">{entry.email}</td>
                  <td className="py-3">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs capitalize">
                      {entry.category}
                    </span>
                  </td>
                  <td className="py-3 text-gray-500">
                    {new Date(entry.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
