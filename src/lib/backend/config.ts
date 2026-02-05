/**
 * Data source configuration for Google Sheets ingestion
 */

export interface SheetSource {
    packageId: string;
    packageName: string;
    sheetId: string;
    sheetUrl: string;
    publishedXlsxUrl: string; // For direct XLSX access without API key
}

export const SHEET_SOURCES: SheetSource[] = [
    {
        packageId: 'Bemonc7-rehab',
        packageName: 'CEmONC Warehouse Package 10',
        sheetId: '2PACX-1vTrpyYcmR_1-9Apkn0l3O7NQHLcrx2hDe52NDxjO4KwofiAG1EWaKfYJPESyNjb8SjP2fWScshd6zMP',
        sheetUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTrpyYcmR_1-9Apkn0l3O7NQHLcrx2hDe52NDxjO4KwofiAG1EWaKfYJPESyNjb8SjP2fWScshd6zMP/pub?output=xlsx',
        publishedXlsxUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTrpyYcmR_1-9Apkn0l3O7NQHLcrx2hDe52NDxjO4KwofiAG1EWaKfYJPESyNjb8SjP2fWScshd6zMP/pub?output=xlsx',
    },
];

export const CONFIG = {
    tabName: 'Data_Entry',
    range: 'A:AD',
    cacheIntervalMs: 30 * 60 * 1000, // 30 minutes
    apiKey: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY || '', // Optional for public sheets
};
