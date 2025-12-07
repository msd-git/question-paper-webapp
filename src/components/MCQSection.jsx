import React, { useState } from "react";

export default function MCQSection({ data, setData }) {
    const [local, setLocal] = useState({
        question: "",
        options: ["", "", "", ""],
        answer: "A",
        marks: ""
    });

    const add = () => {
        if (!local.question.trim()) return alert("Question required.");
        if (local.options.some(o => !o.trim())) return alert("All options required.");
        setData(prev => ({ ...prev, mcq: [...prev.mcq, { ...local }] }));
        setLocal({ question: "", options: ["", "", "", ""], answer: "A", marks: "" });
    };

    const updateOption = (i, v) =>
        setLocal(prev => ({ ...prev, options: prev.options.map((o, idx) => (idx === i ? v : o)) }));

    return (
        <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Multiple Choice Questions (MCQ)</h3>

            <textarea
                className="w-full border p-2 rounded mb-2"
                placeholder="Question"
                value={local.question}
                onChange={e => setLocal(prev => ({ ...prev, question: e.target.value }))}
            />

            <div className="grid grid-cols-2 gap-2 mb-2">
                {["A", "B", "C", "D"].map((label, i) => (
                    <input
                        key={label}
                        placeholder={`${label}) option`}
                        className="border p-2 rounded"
                        value={local.options[i]}
                        onChange={e => updateOption(i, e.target.value)}
                    />
                ))}
            </div>

            <div className="flex items-center gap-2 mb-2">
                <select
                    value={local.answer}
                    className="border p-2 rounded"
                    onChange={e => setLocal(prev => ({ ...prev, answer: e.target.value }))}
                >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                </select>
                <input
                    placeholder="Marks for this MCQ"
                    className="border p-2 rounded"
                    value={local.marks}
                    onChange={e => setLocal(prev => ({ ...prev, marks: e.target.value }))}
                />
                <button className="bg-green-600 text-white px-3 py-2 rounded" onClick={add}>
                    Add MCQ
                </button>
            </div>

            {data.mcq.length > 0 && (
                <div className="mt-3">
                    <h4 className="font-medium">Added MCQs</h4>
                    <ul className="list-decimal ml-5">
                        {data.mcq.map((m, idx) => (
                            <li key={idx} className="text-sm text-gray-700">
                                {m.question} ({m.marks || "0"} marks)
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}