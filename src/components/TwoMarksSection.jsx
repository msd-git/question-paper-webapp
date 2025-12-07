import React, { useState } from "react";

export default function TwoMarksSection({ data, setData }) {
    const [question, setQuestion] = useState("");
    const [marks, setMarks] = useState("");

    const add = () => {
        if (!question.trim()) return alert("Question required.");
        setData(prev => ({ ...prev, twoMarks: [...prev.twoMarks, { question, marks }] }));
        setQuestion("");
        setMarks("");
    };

    return (
        <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Two Marks Questions</h3>
            <input
                className="w-full border p-2 rounded mb-2"
                placeholder="Question"
                value={question}
                onChange={e => setQuestion(e.target.value)}
            />
            <div className="flex items-center gap-2">
                <input
                    className="border p-2 rounded"
                    placeholder="Marks (default 2)"
                    value={marks}
                    onChange={e => setMarks(e.target.value)}
                />
                <button className="bg-green-600 text-white px-3 py-2 rounded" onClick={add}>
                    Add 2-mark Q
                </button>
            </div>

            {data.twoMarks.length > 0 && (
                <div className="mt-3">
                    <h4 className="font-medium">Added 2-mark Questions</h4>
                    <ul className="list-decimal ml-5">
                        {data.twoMarks.map((t, idx) => (
                            <li key={idx} className="text-sm text-gray-700">
                                {t.question} ({t.marks || "2"} marks)
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}