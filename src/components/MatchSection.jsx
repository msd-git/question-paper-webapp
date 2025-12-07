import React, { useState } from "react";

export default function MatchSection({ data, setData }) {
    const [local, setLocal] = useState({ key: "", value: "", marks: "" });

    const add = () => {
        if (!local.key.trim() || !local.value.trim()) return alert("Both sides required.");
        setData(prev => ({ ...prev, match: [...prev.match, local] }));
        setLocal({ key: "", value: "", marks: "" });
    };

    return (
        <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Match the Following</h3>
            <div className="grid grid-cols-2 gap-2 mb-2">
                <input
                    placeholder="Key (Column A)"
                    className="border p-2 rounded"
                    value={local.key}
                    onChange={e => setLocal(prev => ({ ...prev, key: e.target.value }))}
                />
                <input
                    placeholder="Value (Column B)"
                    className="border p-2 rounded"
                    value={local.value}
                    onChange={e => setLocal(prev => ({ ...prev, value: e.target.value }))}
                />
            </div>
            <div className="flex items-center gap-2">
                <input
                    placeholder="Marks for this pair"
                    className="border p-2 rounded"
                    value={local.marks}
                    onChange={e => setLocal(prev => ({ ...prev, marks: e.target.value }))}
                />
                <button className="bg-green-600 text-white px-3 py-2 rounded" onClick={add}>
                    Add Pair
                </button>
            </div>

            {data.match.length > 0 && (
                <div className="mt-3">
                    <h4 className="font-medium">Added Pairs</h4>
                    <ul className="list-decimal ml-5">
                        {data.match.map((m, idx) => (
                            <li key={idx} className="text-sm text-gray-700">
                                {m.key} ↔ {m.value} ({m.marks || "0"} marks)
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}