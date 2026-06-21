const fs = require('fs');
const path = require('path');
const xlsx = require('xlsx');
const { Document, Packer, Paragraph, Table, TableRow, TableCell, TextRun } = require('docx');

const inputFolder = 'C:/Users/ta064/Downloads/Voltas';
const outputFolder = 'C:/Daacoworks-Files/New word document/Word';

if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder, { recursive: true });
}

const excelFiles = fs.readdirSync(inputFolder).filter(file => file.endsWith('.xlsx'));

excelFiles.forEach(file => {
    const filePath = path.join(inputFolder, file);
    const workbook = xlsx.readFile(filePath);
    const sheetNames = workbook.SheetNames;

    sheetNames.forEach(sheetName => {
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 });

        const tableRows = data.map(row =>
            new TableRow({
                children: row.map(cell =>
                    new TableCell({
                        children: [new Paragraph({ children: [new TextRun(String(cell ?? ''))] })],
                    })
                ),
            })
        );

        const doc = new Document({
            sections: [{
                children: [
                    new Paragraph({
                        children: [new TextRun({ text: `${file} - ${sheetName}`, bold: true, size: 28 })],
                    }),
                    new Table({
                        rows: tableRows,
                        width: {
                            size: 100,
                            type: "pct"
                        }
                    })
                ],
            }],
        });

        const baseName = path.basename(file, path.extname(file));
        const safeSheetName = sheetName.replace(/[\/\\:*?"<>|]/g, '_');
        const outputFilePath = path.join(outputFolder, `${baseName}_${safeSheetName}.docx`);

        Packer.toBuffer(doc).then(buffer => {
            fs.writeFileSync(outputFilePath, buffer);
            console.log(`✅ Saved: ${outputFilePath}`);
        });
    });
});
