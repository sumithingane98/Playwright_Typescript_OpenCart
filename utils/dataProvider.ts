import fs from'fs';
import { parse } from 'csv-parse/sync';

export class DataProvider {

    // Method to read data from JSON file
    static getTestDataFromJson(filePath:string): any {
        let data:any = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        return data;
    }

    // Method to read data from CSV file
    static getTestDataFromCsv(filePath:string): any {
        let data:any = parse(fs.readFileSync(filePath), {columns: true, skip_empty_lines: true});
        return data;
    }
}