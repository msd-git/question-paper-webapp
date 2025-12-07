import React from "react";

export default function HeadingForm({ data, setData }) {
    const onChange = (k, v) => {
        setData(prev => ({ ...prev, heading: { ...prev.heading, [k]: v } }));
    };

    return (
        <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-3">Heading</h3>
            <div className="grid grid-cols-2 gap-2">
                <input
                    placeholder="Exam title"
                    className="border p-2 rounded"
                    value={data.heading.title}
                    onChange={e => onChange("title", e.target.value)}
                />
                <input
                    placeholder="Total marks"
                    className="border p-2 rounded"
                    value={data.heading.marks}
                    onChange={e => onChange("marks", e.target.value)}
                />
                <input
                    placeholder="Duration (e.g., 2 hrs)"
                    className="border p-2 rounded"
                    value={data.heading.duration}
                    onChange={e => onChange("duration", e.target.value)}
                />
                <input
                    placeholder="Date (YYYY-MM-DD)"
                    type="date"
                    className="border p-2 rounded"
                    value={data.heading.date}
                    onChange={e => onChange("date", e.target.value)}
                />
                <input
                    placeholder="Time"
                    type="time"
                    className="border p-2 rounded"
                    value={data.heading.time}
                    onChange={e => onChange("time", e.target.value)}
                />
            </div>
        </div>
    );
}