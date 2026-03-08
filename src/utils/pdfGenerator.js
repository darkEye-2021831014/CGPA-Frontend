import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const pdfGenerator = (results) => {
    const doc = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();

    // HEADER
    doc.setFont("Times", "Bold");
    doc.setFontSize(16);
    doc.setTextColor(0, 150, 0);
    doc.text("Author: Ashraful Islam", pageWidth / 2, 60, { align: "center" });

    doc.setFont("Times", "Bold");
    doc.setFontSize(13);
    doc.setTextColor(90, 0, 160);
    doc.text("This Pdf File Was Automatically Generated", pageWidth / 2, 85, { align: "center" });
    doc.text("Based On The Input Files Provided By The User", pageWidth / 2, 105, { align: "center" });

    // FILTER OUT STUDENTS WITH 0 CREDIT
    const filteredResults = results.filter(r => Number(r.credit) > 0);

    if (filteredResults.length === 0) {
        doc.setFontSize(14);
        doc.setTextColor(255, 0, 0);
        doc.text("No students with credit greater than 0.", pageWidth / 2, 150, { align: "center" });
    } else {
        const maxCredit = Math.max(...filteredResults.map(r => Number(r.credit)));

        const tableData = filteredResults.map((r) => [
            r.rank,
            r.reg,
            r.name,
            Number(r.cg).toFixed(2),
            r.letter,
            Number(r.credit) < maxCredit ? `${r.credit}*` : r.credit,
        ]);

        autoTable(doc, {
            startY: 140,
            head: [["Rank", "RegNo", "Name", "CGPA", "Grade", "Total Credit"]],
            body: tableData,
            margin: { left: 60, right: 60 },
            styles: {
                font: "Times",
                fontSize: 12,
                cellPadding: 5,
                halign: "center",
                lineWidth: 0.4,
                lineColor: [120, 120, 120],
            },
            headStyles: {
                fillColor: [230, 230, 230],
                textColor: 0,
                fontStyle: "bold",
            },
            columnStyles: {
                2: { halign: "left" }, // Name column
            },
            // alternating row colors
            didParseCell: function (data) {
                if (data.section === "body") {
                    const rowIndex = data.row.index;
                    if (rowIndex % 2 === 0) {
                        data.cell.styles.fillColor = [245, 245, 245]; // light gray
                    } else {
                        data.cell.styles.fillColor = [255, 250, 205]; // light yellow
                    }
                }
            },
            theme: "grid",
        });

        // FOOTER
        let y = doc.lastAutoTable.finalY + 30;

        doc.setFont("Times", "Bold");
        doc.setFontSize(13);
        doc.setTextColor(0);

        doc.text(
            "N.B: Star(*) After Total Credit Means Drop In One or More Courses.",
            60,
            y
        );

        // right side footer lines
        const footerLines = [
            "Downloaded From - Website",
            "Language Used - JavaScript",
            "Prepared By - darkEye"
        ];

        const pageHeight = doc.internal.pageSize.getHeight();
        const footerHeight = 80; // space needed for footer

        let footerStartY = y + 30;

        // if footer would go off page, move it to a new page
        if (footerStartY + footerHeight > pageHeight) {
            doc.addPage();
            footerStartY = 60;
        }

        const footerX = pageWidth - 230;
        const lineSpacing = 18;

        footerLines.forEach((line, i) => {
            doc.text(line, footerX, footerStartY + lineSpacing * i);
        });
    }

    doc.save("results.pdf");
};