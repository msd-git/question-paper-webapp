import React, { useState } from "react";

export default function FillSection({ data, setData }) {
    const [local, setLocal] = useState({ question: "", marks: "" });

    const add = () => {
        if (!local.question.trim()) return alert("Question required.");
        setData(prev => ({ ...prev, fill: [...prev.fill, local] }));
        setLocal({ question: "", marks: "" });
    };

    return (
        <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Fill in the Blanks</h3>
            <input
                placeholder="Question (use underscores for blanks)"
                className="w-full border p-2 rounded mb-2"
                value={local.question}
                onChange={e => setLocal(prev => ({ ...prev, question: e.target.value }))}
            />
            <div className="flex items-center gap-2">
                <input
                    placeholder="Marks"
                    className="border p-2 rounded"
                    value={local.marks}
                    onChange={e => setLocal(prev => ({ ...prev, marks: e.target.value }))}
                />
                <button className="bg-green-600 text-white px-3 py-2 rounded" onClick={add}>
                    Add Fill
                </button>
            </div>

            {data.fill.length > 0 && (
                <div className="mt-3">
                    <h4 className="font-medium">Added Fill Items</h4>
                    <ul className="list-decimal ml-5">
                        {data.fill.map((f, idx) => (
                            <li key={idx} className="text-sm text-gray-700">
                                {f.question} ({f.marks || "0"} marks)
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}