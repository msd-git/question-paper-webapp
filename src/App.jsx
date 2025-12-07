import React, { useState } from "react";
import HeadingForm from "./components/HeadingForm";
import MCQSection from "./components/MCQSection";
import FillSection from "./components/FillSection";
import MatchSection from "./components/MatchSection";
import TwoMarksSection from "./components/TwoMarksSection";
import FiveMarksSection from "./components/FiveMarksSection";
import Preview from "./components/Preview";
import { exportToDocx, exportToPdf } from "./utils/exporter";

export default function App() {
    const [data, setData] = useState({
        heading: { title: "", marks: "", duration: "", date: "", time: "" },
        mcq: [],
        fill: [],
        match: [],
        twoMarks: [],
        fiveMarks: []
    });

    const validate = () => {
        if (!data.heading.title) return "Exam title is required.";
        return null;
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold mb-4">Question Paper Generator</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="col-span-1 lg:col-span-2 space-y-4">
                        <HeadingForm data={data} setData={setData} />
                        <MCQSection data={data} setData={setData} />
                        <FillSection data={data} setData={setData} />
                        <MatchSection data={data} setData={setData} />
                        <TwoMarksSection data={data} setData={setData} />
                        <FiveMarksSection data={data} setData={setData} />
                    </div>

                    <div className="col-span-1">
                        <div className="bg-white p-4 rounded shadow">
                            <h2 className="font-semibold mb-2">Preview & Export</h2>
                            <div className="mb-3">
                                <button
                                    className="bg-blue-600 text-white px-3 py-2 rounded mr-2"
                                    onClick={() => {
                                        const err = validate();
                                        if (err) return alert(err);
                                        exportToDocx(data);
                                    }}
                                >
                                    Export .docx
                                </button>

                                <button
                                    className="bg-gray-800 text-white px-3 py-2 rounded mr-2"
                                    onClick={() => {
                                        const err = validate();
                                        if (err) return alert(err);
                                        exportToPdf();
                                    }}
                                >
                                    Export PDF (snapshot)
                                </button>
                            </div>

                            <div>
                                <small className="text-gray-600">Live JSON state:</small>
                                <pre className="mt-2 max-h-64 overflow-auto text-xs bg-gray-50 p-2 rounded">
                                    {JSON.stringify(data, null, 2)}
                                </pre>
                            </div>
                        </div>

                        <div className="mt-4">
                            <Preview data={data} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}