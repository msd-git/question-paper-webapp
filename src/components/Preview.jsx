import React from "react";

export default function Preview({ data }) {
    return (
        <div className="bg-white p-4 rounded shadow">
            <div id="paper-preview">
                <div className="text-center mb-4">
                    <h2 className="text-xl font-bold">{data.heading.title || "Exam Title"}</h2>
                    <div className="text-sm text-gray-600">
                        Marks: {data.heading.marks || "-"} | Duration: {data.heading.duration || "-"} | Date: {data.heading.date || "-"} {data.heading.time ? `| ${data.heading.time}` : ""}
                    </div>
                </div>

                {data.mcq.length > 0 && (
                    <div className="mb-4">
                        <h3 className="font-semibold">Section: Multiple Choice Questions</h3>
                        <ol className="list-decimal ml-6">
                            {data.mcq.map((m, idx) => (
                                <li key={idx} className="mb-2">
                                    <div>{m.question} <span className="text-sm text-gray-500">({m.marks || "0"} marks)</span></div>
                                    <div className="ml-4 mt-1">
                                        {m.options.map((opt, i) => (
                                            <div key={i}>{String.fromCharCode(65 + i)}) {opt}</div>
                                        ))}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                )}

                {data.fill.length > 0 && (
                    <div className="mb-4">
                        <h3 className="font-semibold">Section: Fill in the Blanks</h3>
                        <ol className="list-decimal ml-6">
                            {data.fill.map((f, idx) => <li key={idx} className="mb-2">{f.question} <span className="text-sm text-gray-500">({f.marks || "0"} marks)</span></li>)}
                        </ol>
                    </div>
                )}

                {data.match.length > 0 && (
                    <div className="mb-4">
                        <h3 className="font-semibold">Section: Match the Following</h3>
                        <div className="grid grid-cols-2 gap-2">
                            <ol className="list-decimal ml-6">
                                {data.match.map((m, idx) => (<li key={idx}>{m.key}</li>))}
                            </ol>
                            <ol className="list-decimal ml-6">
                                {data.match.map((m, idx) => (<li key={idx}>{m.value}</li>))}
                            </ol>
                        </div>
                    </div>
                )}

                {data.twoMarks.length > 0 && (
                    <div className="mb-4">
                        <h3 className="font-semibold">Section: Two Marks Questions</h3>
                        <ol className="list-decimal ml-6">
                            {data.twoMarks.map((t, idx) => (<li key={idx}>{t.question} <span className="text-sm text-gray-500">({t.marks || "2"})</span></li>))}
                        </ol>
                    </div>
                )}

                {data.fiveMarks.length > 0 && (
                    <div className="mb-4">
                        <h3 className="font-semibold">Section: Five Marks Questions</h3>
                        <ol className="list-decimal ml-6">
                            {data.fiveMarks.map((f, idx) => (<li key={idx}>{f.question} <span className="text-sm text-gray-500">({f.marks || "5"})</span></li>))}
                        </ol>
                    </div>
                )}
            </div>
        </div>
    );
}