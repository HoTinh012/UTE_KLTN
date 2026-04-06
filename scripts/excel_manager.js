const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');
const https = require('https');

const EXCEL_FILE = 'Data KLTN.xlsx';
const JSON_FILE = 'data.json';
const JS_FILE = path.join(__dirname, '..', 'assets', 'js', 'database.js');

/**
 * Download file from URL
 */
function downloadFile(url, dest) {
    return new Promise((resolve, reject) => {
        https.get(url, (response) => {
            const { statusCode } = response;
            if ([301, 302, 307, 308].includes(statusCode)) {
                // Follow redirects
                return downloadFile(response.headers.location, dest).then(resolve).catch(reject);
            }
            if (statusCode !== 200) {
                return reject(new Error(`Failed to download: ${statusCode}`));
            }
            const file = fs.createWriteStream(dest);
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => {});
            reject(err);
        });
    });
}

/**
 * Export Excel sheets to data.json and/or database.js
 */
function exportToJson(sourceFile = EXCEL_FILE, exportJs = false) {
    console.log(`Reading ${sourceFile}...`);
    if (!fs.existsSync(sourceFile)) {
        console.error(`Error: ${sourceFile} not found.`);
        return;
    }

    const workbook = xlsx.readFile(sourceFile);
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

async function run() {
    // CLI usage
    const args = process.argv.slice(2);
    
    if (args.includes('--gsheet')) {
        const gsheetIndex = args.indexOf('--gsheet');
        let rawUrl = args[gsheetIndex + 1];
        
        if (!rawUrl || rawUrl.startsWith('--')) {
            console.error("Error: --gsheet requires a URL.");
            return;
        }

        // Convert short edit link to export link if needed
        let exportUrl = rawUrl;
        if (rawUrl.includes('/edit')) {
            exportUrl = rawUrl.split('/edit')[0] + '/export?format=xlsx';
        }

        console.log(`🔄 Downloading from Google Sheets: ${exportUrl}`);
        try {
            await downloadFile(exportUrl, EXCEL_FILE); // Save as backup and primary source
            console.log(`✅ Data synced to local ${EXCEL_FILE}`);
            
            // Auto run export if bundled with gsheet
            if (args.includes('--export-js')) {
                exportToJson(EXCEL_FILE, true);
            }
        } catch (e) {
            console.error(`❌ Failed to sync from Google Sheets: ${e.message}`);
        }
        return;
    }

    if (args.includes('--export-js')) {
        exportToJson(EXCEL_FILE, true);
    } else if (args.includes('--export')) {
        exportToJson(EXCEL_FILE, false);
    } else if (args.includes('--import')) {
        importFromToExcel();
    } else {
        console.log("Usage:");
        console.log("  node scripts/excel_manager.js [--export | --export-js | --import]");
        console.log("  node scripts/excel_manager.js --gsheet [URL] [--export-js]");
    }
}

run();
