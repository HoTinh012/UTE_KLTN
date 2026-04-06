const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const EXCEL_FILE = 'Data KLTN.xlsx';
const JSON_FILE = 'data.json';
const JS_FILE = path.join(__dirname, '..', 'assets', 'js', 'database.js');

/**
 * Export Excel sheets to data.json and/or database.js
 */
function exportToJson(exportJs = false) {
    console.log(`Reading ${EXCEL_FILE}...`);
    if (!fs.existsSync(EXCEL_FILE)) {
        console.error(`Error: ${EXCEL_FILE} not found.`);
        return;
    }

    const workbook = xlsx.readFile(EXCEL_FILE);
    const result = {};

    workbook.SheetNames.forEach(sheetName => {
        const worksheet = workbook.Sheets[sheetName];
        // Convert to JSON, but keep it clean (strip empty rows)
        result[sheetName] = xlsx.utils.sheet_to_json(worksheet, { defval: "" });
    });

    if (exportJs) {
        const jsContent = `// Automatically generated from Excel by excel_manager.js\nexport const dbData = ${JSON.stringify(result, null, 2)};\n`;
        fs.writeFileSync(JS_FILE, jsContent, 'utf8');
        console.log(`✅ Exported to ${JS_FILE}`);
        
        console.log(`Bundling app with esbuild to bypass CORS...`);
        const { execSync } = require('child_process');
        try {
            execSync('npx esbuild assets/js/app.js --bundle --outfile=assets/js/bundle.js', { stdio: 'inherit' });
            console.log(`✅ App bundled successfully for Offline Mode!`);
        } catch (e) {
            console.error(`❌ Failed to bundle app:`, e.message);
        }
    } else {
        fs.writeFileSync(JSON_FILE, JSON.stringify(result, null, 2), 'utf8');
        console.log(`✅ Exported to ${JSON_FILE}`);
    }
}

/**
 * Import data.json back to Excel
 */
function importFromToExcel() {
    console.log(`Reading ${JSON_FILE}...`);
    if (!fs.existsSync(JSON_FILE)) {
        console.error(`Error: ${JSON_FILE} not found.`);
        return;
    }

    const data = JSON.parse(fs.readFileSync(JSON_FILE, 'utf8'));
    const workbook = xlsx.utils.book_new();

    Object.keys(data).forEach(sheetName => {
        const worksheet = xlsx.utils.json_to_sheet(data[sheetName]);
        xlsx.utils.book_append_sheet(workbook, worksheet, sheetName);
    });

    xlsx.writeFile(workbook, EXCEL_FILE);
    console.log(`✅ Written back to ${EXCEL_FILE}`);
}

// CLI usage
const args = process.argv.slice(2);
if (args.includes('--export-js')) {
    exportToJson(true);
} else if (args.includes('--export')) {
    exportToJson(false);
} else if (args.includes('--import')) {
    importFromToExcel();
} else {
    console.log("Usage: node scripts/excel_manager.js [--export | --export-js | --import]");
}
