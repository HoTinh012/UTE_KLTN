const xlsx = require('xlsx');
const workbook = xlsx.readFile('GoogleSheet_Database.xlsx');
console.log('Sheets in download:', workbook.SheetNames);
workbook.SheetNames.forEach(sheetName => {
    const worksheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(worksheet, { range: 0, defval: "" });
    console.log(`Sheet: ${sheetName}, Rows: ${data.length}`);
    if (data.length > 0) {
        console.log(`  Columns: ${Object.keys(data[0]).join(', ')}`);
    }
});
