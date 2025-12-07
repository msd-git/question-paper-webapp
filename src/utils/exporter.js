import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export async function exportToDocx(data) {
    const doc = new Document();
    doc.addSection({
        properties: {},
        children: [
            new Paragraph({
                children: [new TextRun({ text: data.heading.title || "Exam Paper", bold: true, size: 28 })],
                spacing: { after: 200 }
            }),
            new Paragraph({
                children: [
                    new TextRun({
                        text: `Marks: ${data.heading.marks || "-"}    Duration: ${data.heading.duration || "-"}    Date: ${data.heading.date || "-"} ${data.heading.time || ""}`,
                        size: 22
                    })
                ],
                spacing: { after: 300 }
            })
        ]
    });

    if (data.mcq.length) {
        doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: "Section: Multiple Choice Questions", bold: true })] })] });
        data.mcq.forEach((m, idx) => {
            doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: `${idx + 1}. ${m.question} (${m.marks || "0"} marks)` })] })] });
            m.options.forEach((opt, i) => {
                doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: `   ${String.fromCharCode(65 + i)}. ${opt}` })] })] });
            });
        });
    }

    if (data.fill.length) {
        doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: "Section: Fill in the Blanks", bold: true })] })] });
        data.fill.forEach((f, idx) => {
            doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: `${idx + 1}. ${f.question} (${f.marks || "0"} marks)` })] })] });
        });
    }

    if (data.match.length) {
        doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: "Section: Match the Following", bold: true })] })] });
        data.match.forEach((m, idx) => {
            doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: `${idx + 1}. ${m.key} - ${m.value} (${m.marks || "0"} marks)` })] })] });
        });
    }

    if (data.twoMarks.length) {
        doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: "Section: Two Marks Questions", bold: true })] })] });
        data.twoMarks.forEach((t, idx) => {
            doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: `${idx + 1}. ${t.question} (${t.marks || "2"} marks)` })] })] });
        });
    }

    if (data.fiveMarks.length) {
        doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: "Section: Five Marks Questions", bold: true })] })] });
        data.fiveMarks.forEach((f, idx) => {
            doc.addSection({ children: [new Paragraph({ children: [new TextRun({ text: `${idx + 1}. ${f.question} (${f.marks || "5"} marks)` })] })] });
        });
    }

    const safeTitle = (data.heading.title || "Exam").replace(/[^a-z0-9_\-]/gi, "_");
    const filename = `${safeTitle}_${data.heading.date || "no-date"}.docx`;

    try {
        const blob = await Packer.toBlob(doc);
        saveAs(blob, filename);
    } catch (err) {
        console.error("Export failed", err);
        alert("Export failed. See console.");
    }
}

export async function exportToPdf() {
    const el = document.getElementById("paper-preview");
    if (!el) return alert("Preview area not found.");
    try {
        const canvas = await html2canvas(el, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("paper.pdf");
    } catch (err) {
        console.error(err);
        alert("PDF export failed. See console.");
    }
}