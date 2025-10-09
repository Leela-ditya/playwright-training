// Node.js library for reading and writing Excel files
import * as XLSX from 'xlsx'; 
// Imports Node.js's path module to safely work with file paths. Helps convert relative paths to absolute paths using path.resolve()
import * as path from 'path';

export function readExcelData(filepath: string): { username: string; password: string; testcasename: string }[] {
    const workbook = XLSX.readFile(path.resolve(filepath));
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(sheet)
}
