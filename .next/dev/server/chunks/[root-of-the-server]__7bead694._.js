module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/src/lib/backend/config.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Data source configuration for Google Sheets ingestion
 */ __turbopack_context__.s([
    "CONFIG",
    ()=>CONFIG,
    "SHEET_SOURCES",
    ()=>SHEET_SOURCES
]);
const SHEET_SOURCES = [
    {
        packageId: 'Bemonc7-rehab',
        packageName: 'CEmONC Warehouse Package 10',
        sheetId: '2PACX-1vTrpyYcmR_1-9Apkn0l3O7NQHLcrx2hDe52NDxjO4KwofiAG1EWaKfYJPESyNjb8SjP2fWScshd6zMP',
        sheetUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTrpyYcmR_1-9Apkn0l3O7NQHLcrx2hDe52NDxjO4KwofiAG1EWaKfYJPESyNjb8SjP2fWScshd6zMP/pub?output=xlsx',
        publishedXlsxUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTrpyYcmR_1-9Apkn0l3O7NQHLcrx2hDe52NDxjO4KwofiAG1EWaKfYJPESyNjb8SjP2fWScshd6zMP/pub?output=xlsx'
    }
];
const CONFIG = {
    tabName: 'Data_Entry',
    range: 'A:AD',
    cacheIntervalMs: 30 * 60 * 1000,
    apiKey: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY || ''
};
}),
"[project]/src/types/index.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "taskSchema",
    ()=>taskSchema
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__ = __turbopack_context__.i("[externals]/zod [external] (zod, esm_import, [project]/node_modules/zod)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const taskSchema = __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].object({
    package_id: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].union([
        __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string(),
        __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number()
    ]).transform((val)=>String(val)),
    package_name: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string(),
    district: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string(),
    site_id: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].union([
        __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string(),
        __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number()
    ]).transform(String),
    site_name: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string(),
    discipline: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string(),
    task_name: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string(),
    planned_start: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].date().nullable(),
    planned_finish: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].date().nullable(),
    planned_duration_days: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number().nullable(),
    actual_start: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].date().nullable(),
    actual_finish: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].date().nullable(),
    progress_pct: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number().min(0).max(100).nullable(),
    Variance: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].number().nullable(),
    delay_flag_calc: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().nullable(),
    last_updated: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].date().nullable(),
    remarks: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().nullable(),
    // Photo fields - allow empty strings and transform to null
    photo_folder_url: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().transform((val)=>val === '' ? null : val).nullable().optional(),
    cover_photo_share_url: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().transform((val)=>val === '' ? null : val).nullable().optional(),
    cover_photo_direct_url: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().transform((val)=>val === '' ? null : val).nullable().optional(),
    // Optional fields for before/after photos
    before_photo_share_url: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().transform((val)=>val === '' ? null : val).nullable().optional(),
    before_photo_direct_url: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().transform((val)=>val === '' ? null : val).nullable().optional(),
    after_photo_share_url: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().transform((val)=>val === '' ? null : val).nullable().optional(),
    after_photo_direct_url: __TURBOPACK__imported__module__$5b$externals$5d2f$zod__$5b$external$5d$__$28$zod$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$zod$29$__["z"].string().transform((val)=>val === '' ? null : val).nullable().optional()
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/dataParser.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "clampProgress",
    ()=>clampProgress,
    "computeTaskStatus",
    ()=>computeTaskStatus,
    "excelDateToJSDate",
    ()=>excelDateToJSDate,
    "extractDriveFile",
    ()=>extractDriveFile,
    "parseDMY",
    ()=>parseDMY,
    "parseXLSXFile",
    ()=>parseXLSXFile,
    "resolvePhotoURL",
    ()=>resolvePhotoURL,
    "validateTaskData",
    ()=>validateTaskData
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$xlsx__$5b$external$5d$__$28$xlsx$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$xlsx$29$__ = __turbopack_context__.i("[externals]/xlsx [external] (xlsx, cjs, [project]/node_modules/xlsx)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__ = __turbopack_context__.i("[externals]/dayjs [external] (dayjs, cjs, [project]/node_modules/dayjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs$2f$plugin$2f$customParseFormat$2e$js__$5b$external$5d$__$28$dayjs$2f$plugin$2f$customParseFormat$2e$js$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__ = __turbopack_context__.i("[externals]/dayjs/plugin/customParseFormat.js [external] (dayjs/plugin/customParseFormat.js, cjs, [project]/node_modules/dayjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/types/index.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
// Enable strict date parsing
__TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"].extend(__TURBOPACK__imported__module__$5b$externals$5d2f$dayjs$2f$plugin$2f$customParseFormat$2e$js__$5b$external$5d$__$28$dayjs$2f$plugin$2f$customParseFormat$2e$js$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"]);
// Constants
const STALE_DAYS = 14;
const AHEAD_DELTA = 10;
const ONTRACK_LOW = -10;
const ATRISK_LOW = -25;
function parseDMY(value) {
    if (!value) return null;
    // Handle Excel serial dates (numbers)
    if (typeof value === 'number') {
        return excelDateToJSDate(value);
    }
    // Handle date objects
    if (value instanceof Date) {
        return value;
    }
    // Handle string dates
    if (typeof value === 'string') {
        const str = value.trim();
        // Try DD-MM-YYYY format (strict)
        let parsed = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"])(str, 'DD-MM-YYYY', true);
        if (parsed.isValid()) {
            return parsed.toDate();
        }
        // Try DD/MM/YYYY format (strict)
        parsed = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"])(str, 'DD/MM/YYYY', true);
        if (parsed.isValid()) {
            return parsed.toDate();
        }
        // Fallback to default parsing (less strict)
        parsed = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"])(str);
        if (parsed.isValid()) {
            return parsed.toDate();
        }
    }
    return null;
}
function excelDateToJSDate(serial) {
    if (serial instanceof Date) return serial;
    if (!serial) return null;
    // If it's a string, try to parse it
    if (typeof serial === 'string') {
        return parseDMY(serial);
    }
    // Excel serial date (days since 1900-01-01, but Excel incorrectly treats 1900 as leap year)
    if (typeof serial === 'number') {
        const utc_days = Math.floor(serial - 25569);
        const utc_value = utc_days * 86400;
        const date_info = new Date(utc_value * 1000);
        return date_info;
    }
    return null;
}
function extractDriveFile(url) {
    if (!url) return null;
    // Match: /file/d/<ID>/ (drive.google.com or docs.google.com)
    let match = url.match(/\/file\/d\/([-\w]+)/);
    if (match) return match[1];
    // Match: id=<ID> (including open?id= and uc?id=)
    match = url.match(/[?&]id=([-\w]+)/);
    if (match) return match[1];
    // Match: /open?id=<ID> (older style)
    match = url.match(/\/open\?id=([-\w]+)/);
    if (match) return match[1];
    // Match: /uc?id=<ID> (export link)
    match = url.match(/\/uc\?id=([-\w]+)/);
    if (match) return match[1];
    return null;
}
function resolvePhotoURL(directUrl, shareUrl) {
    // Prefer direct URL
    if (directUrl && directUrl.trim().length > 0) {
        return {
            resolved: directUrl,
            status: 'direct-ok'
        };
    }
    // Try to extract file ID from share URL
    if (shareUrl && shareUrl.trim().length > 0) {
        const fileId = extractDriveFile(shareUrl);
        if (fileId) {
            const resolved = `https://drive.google.com/uc?export=view&id=${fileId}`;
            return {
                resolved,
                status: 'resolved-from-share'
            };
        }
        return {
            resolved: null,
            status: 'unresolvable'
        };
    }
    return {
        resolved: null,
        status: 'missing'
    };
}
function validateTaskData(task, parsedDates) {
    const issues = [];
    const { planned_start, planned_finish, actual_start, actual_finish, last_updated } = parsedDates;
    // Check: planned finish before start
    if (planned_start && planned_finish && planned_finish < planned_start) {
        issues.push('planned_finish_before_start');
    }
    // Check: actual finish before start
    if (actual_start && actual_finish && actual_finish < actual_start) {
        issues.push('actual_finish_before_start');
    }
    // Check: progress out of range (already clamped in schema, but flag it)
    if (task.progress_pct !== null && (task.progress_pct < 0 || task.progress_pct > 100)) {
        issues.push('progress_out_of_range');
    }
    // Check: completed but missing actual_finish
    if (task.progress_pct !== null && task.progress_pct >= 100 && !actual_finish) {
        issues.push('completed_but_missing_actual_finish');
    }
    // Check: missing planned dates
    if (!planned_start || !planned_finish) {
        issues.push('missing_planned_dates');
    }
    // Check: stale update
    if (last_updated) {
        const daysSinceUpdate = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"])().diff((0, __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"])(last_updated), 'day');
        if (daysSinceUpdate > STALE_DAYS) {
            issues.push('stale_update');
        }
    }
    // Check: duration missing or zero
    if (task.planned_duration_days === null || task.planned_duration_days <= 0) {
        issues.push('duration_missing_or_zero');
    }
    // Determine highest severity
    let flag = null;
    if (issues.includes('planned_finish_before_start') || issues.includes('actual_finish_before_start') || issues.includes('progress_out_of_range')) {
        flag = 'critical';
    } else if (issues.includes('completed_but_missing_actual_finish') || issues.includes('missing_planned_dates') || issues.includes('stale_update')) {
        flag = 'warning';
    } else if (issues.length > 0) {
        flag = 'info';
    }
    return {
        issues,
        flag
    };
}
function computeTaskStatus(task) {
    const today = new Date();
    const today_epoch = today.getTime();
    // Parse dates using DD-MM-YYYY parser
    const planned_start = parseDMY(task.planned_start);
    const planned_finish = parseDMY(task.planned_finish);
    const actual_start = parseDMY(task.actual_start);
    const actual_finish = parseDMY(task.actual_finish);
    const last_updated = parseDMY(task.last_updated);
    // Generate unique keys
    const site_uid = `${task.package_id}|${task.district}|${task.site_id}`;
    const task_uid = `${site_uid}|${task.discipline}|${task.task_name}`;
    const siteKey = `${task.package_id}__${task.site_id}`; // Legacy format
    // Task weight
    const task_weight_days = Math.max(1, task.planned_duration_days || 1);
    const task_weight_final = task_weight_days; // Can add override logic later
    // Validate data quality
    const qualityReport = validateTaskData(task, {
        planned_start,
        planned_finish,
        actual_start,
        actual_finish,
        last_updated
    });
    // Stale update check
    const stale_update_flag = last_updated ? (0, __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"])(today).diff((0, __TURBOPACK__imported__module__$5b$externals$5d2f$dayjs__$5b$external$5d$__$28$dayjs$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$dayjs$29$__["default"])(last_updated), 'day') > STALE_DAYS : false;
    // Calculate planned progress (baseline)
    let planned_progress_pct = null;
    if (planned_start && planned_finish) {
        const S = planned_start.getTime();
        const F = planned_finish.getTime();
        const T = today_epoch;
        if (T <= S) {
            planned_progress_pct = 0;
        } else if (T >= F) {
            planned_progress_pct = 100;
        } else {
            planned_progress_pct = (T - S) / (F - S) * 100;
        }
    }
    // Progress delta
    const progress_delta_pct = task.progress_pct !== null && planned_progress_pct !== null ? task.progress_pct - planned_progress_pct : null;
    // Schedule bucket
    let schedule_bucket = null;
    if (progress_delta_pct !== null) {
        if (progress_delta_pct > AHEAD_DELTA) {
            schedule_bucket = 'ahead';
        } else if (progress_delta_pct >= ONTRACK_LOW) {
            schedule_bucket = 'on-track';
        } else if (progress_delta_pct >= ATRISK_LOW) {
            schedule_bucket = 'at-risk';
        } else {
            schedule_bucket = 'delayed';
        }
    }
    // Task status (5 states)
    let status;
    let is_completed = false;
    let is_overdue = false;
    let is_stalled = false;
    if (actual_finish || task.progress_pct !== null && task.progress_pct >= 100) {
        status = 'completed';
        is_completed = true;
    } else if (!actual_start && (task.progress_pct === null || task.progress_pct === 0)) {
        status = 'not-started';
    } else if (planned_finish && today > planned_finish) {
        status = 'overdue';
        is_overdue = true;
    } else if (stale_update_flag && task.progress_pct !== null && task.progress_pct > 0) {
        status = 'stalled';
        is_stalled = true;
    } else {
        status = 'in-progress';
    }
    // Fallback: If schedule_bucket is still null but task is overdue/stalled, mark as delayed
    if (schedule_bucket === null && (is_overdue || is_stalled)) {
        schedule_bucket = 'delayed';
    } else if (schedule_bucket === null && is_completed) {
        schedule_bucket = 'on-track';
    } else if (schedule_bucket === null && task.delay_flag_calc && task.delay_flag_calc.toUpperCase().includes('DELAY')) {
        schedule_bucket = 'delayed';
    } else if (schedule_bucket === null && status === 'in-progress') {
        schedule_bucket = 'on-track';
    }
    // Slip days
    let slip_days = 0;
    if (status === 'completed' && actual_finish && planned_finish) {
        slip_days = Math.floor((actual_finish.getTime() - planned_finish.getTime()) / (1000 * 60 * 60 * 24));
    } else if (is_overdue && planned_finish) {
        slip_days = Math.floor((today.getTime() - planned_finish.getTime()) / (1000 * 60 * 60 * 24));
    }
    // Photo resolution
    // const coverResult = resolvePhotoURL(task.cover_photo_direct_url, task.cover_photo_share_url);
    const beforeResult = resolvePhotoURL(task.before_photo_direct_url, task.before_photo_share_url);
    const afterResult = resolvePhotoURL(task.after_photo_direct_url, task.after_photo_share_url);
    // Evidence status
    const has_before = beforeResult.resolved !== null;
    const has_after = afterResult.resolved !== null;
    let evidence_status;
    if (has_before && has_after) {
        evidence_status = 'before-after';
    } else if (has_before) {
        evidence_status = 'before-only';
    } else if (has_after) {
        evidence_status = 'after-only';
    } else {
        evidence_status = 'none';
    }
    const evidence_compliant_flag = evidence_status === 'before-after';
    // Risk score
    const missing_evidence = evidence_compliant_flag ? 0 : 1;
    const risk_task = (is_overdue ? 50 : 0) + (stale_update_flag ? 20 : 0) + missing_evidence * 10 + Math.max(0, -(progress_delta_pct || 0));
    // Legacy isDelayed flag (for backward compatibility)
    const isDelayed = task.delay_flag_calc?.toUpperCase().includes('DELAY') ?? false;
    return {
        ...task,
        // Keys
        site_uid,
        task_uid,
        siteKey,
        // Status
        status,
        is_completed,
        is_overdue,
        is_stalled,
        isDelayed,
        // Schedule intelligence
        planned_progress_pct,
        progress_delta_pct,
        schedule_bucket,
        slip_days,
        stale_update_flag,
        // Weights
        weight: task_weight_final,
        task_weight_days,
        task_weight_final,
        task_weight_norm_site: 1,
        // Photos
        before_url_resolved: beforeResult.resolved,
        after_url_resolved: afterResult.resolved,
        before_photo_status: beforeResult.status,
        after_photo_status: afterResult.status,
        evidence_status,
        evidence_compliant_flag,
        // Quality
        data_quality_issues: qualityReport.issues,
        data_quality_flag: qualityReport.flag,
        // Risk
        risk_task,
        // Reference
        today_epoch
    };
}
async function parseXLSXFile(file) {
    return new Promise((resolve, reject)=>{
        const reader = new FileReader();
        reader.onload = (e)=>{
            try {
                const data = new Uint8Array(e.target?.result);
                const workbook = __TURBOPACK__imported__module__$5b$externals$5d2f$xlsx__$5b$external$5d$__$28$xlsx$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$xlsx$29$__["read"](data, {
                    type: 'array',
                    cellDates: true
                });
                // Find Data_Entry sheet or use first sheet
                let sheetName = 'Data_Entry';
                if (!workbook.SheetNames.includes(sheetName)) {
                    sheetName = workbook.SheetNames[0];
                    console.warn(`Sheet "Data_Entry" not found, using "${sheetName}"`);
                }
                const worksheet = workbook.Sheets[sheetName];
                const rawData = __TURBOPACK__imported__module__$5b$externals$5d2f$xlsx__$5b$external$5d$__$28$xlsx$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$xlsx$29$__["utils"].sheet_to_json(worksheet, {
                    raw: false,
                    defval: null
                });
                // Parse and validate each row
                const tasks = [];
                if (rawData.length === 0) {
                    reject(new Error(`No data found in sheet "${sheetName}"`));
                    return;
                }
                console.log(`Found ${rawData.length} rows. First row keys:`, Object.keys(rawData[0] || {}));
                for(let i = 0; i < rawData.length; i++){
                    try {
                        const rowData = rawData[i];
                        // Skip empty rows
                        if (!rowData.site_id && !rowData.package_id) {
                            console.warn(`Row ${i + 2} skipped: missing site_id or package_id`);
                            continue;
                        }
                        // Convert dates using DD-MM-YYYY parser
                        const processedRow = {
                            ...rowData,
                            planned_start: parseDMY(rowData.planned_start),
                            planned_finish: parseDMY(rowData.planned_finish),
                            actual_start: parseDMY(rowData.actual_start),
                            actual_finish: parseDMY(rowData.actual_finish),
                            last_updated: parseDMY(rowData.last_updated),
                            progress_pct: rowData.progress_pct != null ? Number(rowData.progress_pct) : null,
                            planned_duration_days: rowData.planned_duration_days != null ? Number(rowData.planned_duration_days) : null,
                            Variance: rowData.Variance != null ? Number(rowData.Variance) : null
                        };
                        const validated = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$index$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["taskSchema"].parse(processedRow);
                        tasks.push(validated);
                    } catch (err) {
                        console.error(`Failed to parse row ${i + 2}:`, rawData[i], err);
                    // Continue with other rows
                    }
                }
                if (tasks.length === 0) {
                    reject(new Error('No valid tasks could be parsed from the Excel file. Check column names and data format.'));
                    return;
                }
                console.log(`Successfully parsed ${tasks.length} tasks`);
                resolve(tasks);
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = ()=>reject(reader.error);
        reader.readAsArrayBuffer(file);
    });
}
function clampProgress(pct) {
    if (pct === null) return 0;
    return Math.max(0, Math.min(100, pct));
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/backend/google-sheets-client.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "fetchAllComplianceData",
    ()=>fetchAllComplianceData,
    "fetchAllIPCData",
    ()=>fetchAllIPCData,
    "fetchAllSheets",
    ()=>fetchAllSheets,
    "mapRowToTask",
    ()=>mapRowToTask
]);
/**
 * Google Sheets Client - Fetches published XLSX files directly
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/backend/config.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataParser.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
/**
 * Parse raw compliance data into PackageCompliance with status logic
 */ function parseComplianceData(raw) {
    if (!raw) {
        return {
            no_of_staff_rfb: null,
            cesmps_submitted: null,
            ohs_measures: null,
            status: 'UNKNOWN',
            issues: [
                'Compliance data not available'
            ]
        };
    }
    // Parse Yes/No fields (all three are Yes/No format)
    const parseYesNo = (val)=>{
        if (!val && val !== 0) return null;
        const normalized = String(val).toLowerCase().trim();
        if (normalized === 'yes') return 'Yes';
        if (normalized === 'no') return 'No';
        return null;
    };
    const staffRfb = parseYesNo(raw.no_of_staff_rfb);
    const cesmps = parseYesNo(raw.cesmps_submitted);
    const ohs = parseYesNo(raw.ohs_measures);
    // Determine status and issues
    const issues = [];
    const allBlank = staffRfb === null && cesmps === null && ohs === null;
    if (allBlank) {
        return {
            no_of_staff_rfb: staffRfb,
            cesmps_submitted: cesmps,
            ohs_measures: ohs,
            status: 'UNKNOWN',
            issues: [
                'All compliance fields are blank'
            ]
        };
    }
    // Check each field for compliance issues
    if (staffRfb !== 'Yes') {
        issues.push(staffRfb === null ? 'Staff RFB status unknown' : 'Staff RFB not submitted');
    }
    if (cesmps !== 'Yes') {
        issues.push(cesmps === null ? 'CESMPS submission status unknown' : 'CESMPS not submitted');
    }
    if (ohs !== 'Yes') {
        issues.push(ohs === null ? 'OHS measures status unknown' : 'OHS measures not in place');
    }
    const status = issues.length === 0 ? 'COMPLIANT' : 'NON_COMPLIANT';
    return {
        no_of_staff_rfb: staffRfb,
        cesmps_submitted: cesmps,
        ohs_measures: ohs,
        status,
        issues
    };
}
async function fetchAllComplianceData() {
    console.log('Extracting compliance data from published XLSX files...');
    const complianceMap = new Map();
    const results = await Promise.allSettled(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["SHEET_SOURCES"].map(async (source)=>{
        try {
            console.log(`📋 Fetching compliance for ${source.packageId}...`);
            const response = await fetch(source.publishedXlsxUrl);
            if (!response.ok) {
                throw new Error(`Failed to fetch XLSX: ${response.statusText}`);
            }
            const arrayBuffer = await response.arrayBuffer();
            const data = new Uint8Array(arrayBuffer);
            // Import XLSX dynamically
            const XLSX = await __turbopack_context__.A("[externals]/xlsx [external] (xlsx, cjs, [project]/node_modules/xlsx, async loader)");
            const workbook = XLSX.read(data, {
                type: 'array',
                cellDates: true
            });
            // Find Data_Entry sheet
            let sheetName = 'Data_Entry';
            if (!workbook.SheetNames.includes(sheetName)) {
                sheetName = workbook.SheetNames[0];
            }
            const worksheet = workbook.Sheets[sheetName];
            const jsonRows = XLSX.utils.sheet_to_json(worksheet, {
                raw: false,
                defval: null
            });
            // Debug: log first row to see all columns
            console.log(`📋 ${source.packageId} - Total rows: ${jsonRows.length}`);
            if (jsonRows.length > 0) {
                console.log(`📋 ${source.packageId} - Row 1 columns:`, Object.keys(jsonRows[0]));
                console.log(`📋 ${source.packageId} - Row 1 data:`, jsonRows[0]);
            }
            // Row 2 is at index 0 (since sheet_to_json skips headers)
            if (jsonRows.length > 0) {
                const row = jsonRows[0];
                // Try to find columns with different possible names
                const staffRfbNames = [
                    'No_of_Staff_RFB',
                    'No of Staff RFB',
                    'Staff RFB',
                    'No_of_Staff_RFB'
                ];
                const cesmpNames = [
                    'CESMPS_Submitted',
                    'CESMPS_Submitte',
                    'CEMSPS_Submitted',
                    'CESMPS'
                ];
                const ohsNames = [
                    'OHS_Measures',
                    'OHS Measures',
                    'OHS',
                    'OHS_Measures'
                ];
                let staffValue = null;
                let cesmpsValue = null;
                let ohsValue = null;
                // Search for each column
                for (const colName of staffRfbNames){
                    if (colName in row && row[colName] !== null && row[colName] !== undefined && row[colName] !== '') {
                        staffValue = row[colName];
                        console.log(`✅ ${source.packageId} - Found Staff RFB at "${colName}": ${staffValue}`);
                        break;
                    }
                }
                for (const colName of cesmpNames){
                    if (colName in row && row[colName] !== null && row[colName] !== undefined && row[colName] !== '') {
                        cesmpsValue = row[colName];
                        console.log(`✅ ${source.packageId} - Found CESMPS at "${colName}": ${cesmpsValue}`);
                        break;
                    }
                }
                for (const colName of ohsNames){
                    if (colName in row && row[colName] !== null && row[colName] !== undefined && row[colName] !== '') {
                        ohsValue = row[colName];
                        console.log(`✅ ${source.packageId} - Found OHS at "${colName}": ${ohsValue}`);
                        break;
                    }
                }
                const rawData = {
                    no_of_staff_rfb: staffValue,
                    cesmps_submitted: cesmpsValue?.toString() ?? null,
                    ohs_measures: ohsValue?.toString() ?? null
                };
                console.log(`📋 ${source.packageId} - Final raw data:`, rawData);
                const compliance = parseComplianceData(rawData);
                return {
                    packageId: source.packageId,
                    compliance
                };
            } else {
                console.warn(`⚠️ No row 1 data found for ${source.packageId}`);
                return {
                    packageId: source.packageId,
                    compliance: parseComplianceData(null)
                };
            }
        } catch (error) {
            console.error(`Error extracting compliance for ${source.packageId}:`, error);
            return {
                packageId: source.packageId,
                compliance: parseComplianceData(null)
            };
        }
    }));
    results.forEach((result)=>{
        if (result.status === 'fulfilled') {
            const { packageId, compliance } = result.value;
            complianceMap.set(packageId, compliance);
            console.log(`✅ Compliance for ${packageId}: ${compliance.status}`);
        }
    });
    return complianceMap;
}
async function fetchAllSheets() {
    console.log('Fetching published XLSX sheets for task data...');
    const results = await Promise.allSettled(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["SHEET_SOURCES"].map(async (source)=>{
        try {
            const response = await fetch(source.publishedXlsxUrl);
            if (!response.ok) {
                throw new Error(`Failed to fetch XLSX: ${response.statusText}`);
            }
            const arrayBuffer = await response.arrayBuffer();
            const data = new Uint8Array(arrayBuffer);
            const XLSX = await __turbopack_context__.A("[externals]/xlsx [external] (xlsx, cjs, [project]/node_modules/xlsx, async loader)");
            const workbook = XLSX.read(data, {
                type: 'array',
                cellDates: true
            });
            let sheetName = 'Data_Entry';
            if (!workbook.SheetNames.includes(sheetName)) {
                sheetName = workbook.SheetNames[0];
            }
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, {
                raw: false,
                defval: null
            });
            // Debug: log all available columns
            console.log(`📋 ${source.packageId} - Total rows: ${jsonData.length}`);
            if (jsonData.length > 0) {
                console.log(`📋 ${source.packageId} - Column headers:`, Object.keys(jsonData[0]));
                console.log(`📋 ${source.packageId} - Row 2 data:`, jsonData[0]);
            }
            return {
                packageId: source.packageId,
                rows: jsonData
            };
        } catch (error) {
            console.error(`Error fetching sheet ${source.packageId}:`, error);
            throw error;
        }
    }));
    const dataMap = new Map();
    results.forEach((result, index)=>{
        const source = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["SHEET_SOURCES"][index];
        if (result.status === 'fulfilled') {
            const { packageId, rows } = result.value;
            dataMap.set(packageId, rows);
            console.log(`✅ Fetched ${rows.length} rows from ${packageId}`);
        } else {
            console.error(`❌ Failed to fetch ${source.packageId}:`, result.reason);
            dataMap.set(source.packageId, []);
        }
    });
    return dataMap;
}
function mapRowToTask(row, packageId, packageName) {
    try {
        // Skip empty rows
        if (!row['Site ID'] && !row['site_id']) {
            return null;
        }
        // Handle both possible header formats
        const getValue = (key1, key2)=>{
            const val = row[key1] || row[key2];
            return val ? String(val).trim() : '';
        };
        const getNumber = (key1, key2)=>{
            const val = row[key1] || row[key2];
            if (val === null || val === undefined || val === '') return null;
            const num = Number(val);
            return isNaN(num) ? null : num;
        };
        return {
            package_id: packageId,
            package_name: packageName,
            district: getValue('District', 'district'),
            site_id: getValue('Site ID', 'site_id'),
            site_name: getValue('Site Name', 'site_name'),
            discipline: getValue('Discipline', 'discipline'),
            task_name: getValue('Task Name', 'task_name'),
            planned_start: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["parseDMY"])(getValue('Planned Start', 'planned_start')),
            planned_finish: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["parseDMY"])(getValue('Planned Finish', 'planned_finish')),
            planned_duration_days: getNumber('Planned Duration (Days)', 'planned_duration_days'),
            actual_start: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["parseDMY"])(getValue('Actual Start', 'actual_start')),
            actual_finish: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["parseDMY"])(getValue('Actual Finish', 'actual_finish')),
            progress_pct: getNumber('Progress %', 'progress_pct'),
            Variance: getNumber('Variance', 'Variance'),
            delay_flag_calc: getValue('Delay Flag', 'delay_flag_calc'),
            last_updated: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["parseDMY"])(getValue('Last Updated', 'last_updated')),
            remarks: getValue('Remarks', 'remarks'),
            photo_folder_url: getValue('Photo Folder', 'photo_folder_url'),
            cover_photo_share_url: getValue('Cover Photo', 'cover_photo_share_url'),
            before_photo_share_url: getValue('Before Photo', 'before_photo_share_url'),
            after_photo_share_url: getValue('After Photo', 'after_photo_share_url'),
            cover_photo_direct_url: null,
            before_photo_direct_url: null,
            after_photo_direct_url: null
        };
    } catch (error) {
        console.error('Error mapping row to task:', error, row);
        return null;
    }
}
/**
 * Parse IPC data from sheet row 2, columns Y-AD (0-indexed 24-29)
 */ function parseIPCData(sheet, XLSX) {
    console.log('[IPCData] Starting to parse IPC data...');
    console.log('[IPCData] Sheet !ref:', sheet['!ref']);
    console.log('[IPCData] All sheet keys:', Object.keys(sheet).filter((k)=>!k.startsWith('!')).slice(0, 50));
    const records = [];
    // Status mapping
    const statusMap = {
        'not submitted': 'not submitted',
        'submitted': 'submitted',
        'in process': 'in process',
        'released': 'released'
    };
    // IPC columns: Y, Z, AA, AB, AC, AD (0-indexed: 24, 25, 26, 27, 28, 29)
    for(let col = 24; col <= 29; col++){
        const ipcNumber = `IPC ${col - 23}`;
        // Row 2 is index 1 (0-indexed)
        const statusCell = XLSX.utils.encode_cell({
            r: 1,
            c: col
        });
        console.log(`[IPCData] Reading Row 2, Column ${col} (${statusCell})...`);
        const cellValue = sheet[statusCell];
        console.log(`[IPCData] Cell ${statusCell} raw value:`, cellValue);
        // Extract value safely
        const statusRaw = cellValue && typeof cellValue === 'object' && 'v' in cellValue && cellValue.v ? String(cellValue.v).toLowerCase().trim() : null;
        console.log(`[IPCData] Cell ${statusCell}: value="${statusRaw}", parsed="${statusRaw}"`);
        const status = statusRaw && statusMap[statusRaw] ? statusMap[statusRaw] : null;
        records.push({
            ipcNumber,
            status
        });
    }
    console.log('[IPCData] Final parsed records:', records);
    console.log('[IPCData] Non-null records:', records.filter((r)=>r.status !== null).length);
    return {
        records
    };
}
async function fetchAllIPCData() {
    console.log('Extracting IPC data from published XLSX files...');
    try {
        // For simplicity, fetch from first sheet source
        const source = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["SHEET_SOURCES"][0];
        console.log(`📋 Fetching IPC data for ${source.packageId}...`);
        const response = await fetch(source.publishedXlsxUrl);
        if (!response.ok) {
            throw new Error(`Failed to fetch XLSX: ${response.statusText}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        const data = new Uint8Array(arrayBuffer);
        // Import XLSX dynamically
        const XLSX = await __turbopack_context__.A("[externals]/xlsx [external] (xlsx, cjs, [project]/node_modules/xlsx, async loader)");
        const workbook = XLSX.read(data, {
            type: 'array',
            cellDates: false
        });
        // Find Data_Entry sheet
        let sheetName = 'Data_Entry';
        if (!workbook.SheetNames.includes(sheetName)) {
            sheetName = workbook.SheetNames[0];
        }
        const worksheet = workbook.Sheets[sheetName];
        const ipcData = parseIPCData(worksheet, XLSX);
        console.log('✅ IPC data extracted:', ipcData);
        return ipcData;
    } catch (error) {
        console.error('Error extracting IPC data:', error);
        return {
            records: []
        };
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/dataProcessor.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyFilters",
    ()=>applyFilters,
    "computeKPIs",
    ()=>computeKPIs,
    "getFilterOptions",
    ()=>getFilterOptions,
    "groupTasksBySite",
    ()=>groupTasksBySite,
    "normalizeSiteWeights",
    ()=>normalizeSiteWeights
]);
function normalizeSiteWeights(tasks) {
    const siteWeights = new Map();
    // Calculate total weight per site
    for (const task of tasks){
        const siteKey = task.site_uid || task.siteKey;
        const currentTotal = siteWeights.get(siteKey) || 0;
        siteWeights.set(siteKey, currentTotal + task.task_weight_final);
    }
    // Normalize weights
    return tasks.map((task)=>{
        const siteKey = task.site_uid || task.siteKey;
        const siteTotal = siteWeights.get(siteKey) || 1;
        return {
            ...task,
            task_weight_norm_site: task.task_weight_final / siteTotal
        };
    });
}
function groupTasksBySite(tasks) {
    const siteMap = new Map();
    for (const task of tasks){
        const existing = siteMap.get(task.siteKey) || [];
        existing.push(task);
        siteMap.set(task.siteKey, existing);
    }
    const sites = [];
    for (const [siteKey, siteTasks] of siteMap.entries()){
        const firstTask = siteTasks[0];
        // Compute weighted progress
        // CRITICAL FIX: Tasks with null progress MUST be included with 0% progress
        // BUG WAS: if (task.progress_pct !== null) excluded tasks from denominator
        let totalWeightedProgress = 0;
        let totalWeight = 0;
        // Debug logging for specific site
        const isDebugSite = firstTask.site_name === 'BHU Islampura';
        if (isDebugSite) {
            console.log('\n=== DEBUG: Site Progress Calculation ===');
            console.log(`Site: ${firstTask.site_name} (${siteKey})`);
            console.log(`Total tasks in site: ${siteTasks.length}`);
        }
        for (const task of siteTasks){
            // CRITICAL: Treat null/undefined progress as 0, NOT exclude the task
            const progress = task.progress_pct ?? 0;
            const weight = task.weight || 1; // Fallback weight if missing
            totalWeightedProgress += progress * weight;
            totalWeight += weight;
            if (isDebugSite) {
                console.log(`  Task: ${task.task_name}`);
                console.log(`    - progress_pct (raw): ${task.progress_pct}`);
                console.log(`    - progress (used): ${progress}`);
                console.log(`    - weight: ${weight}`);
                console.log(`    - contribution: ${progress * weight}`);
            }
        }
        // Calculate final weighted progress
        // Safety: clamp between 0 and 100, handle zero-task edge case
        let weightedProgress = totalWeight > 0 ? totalWeightedProgress / totalWeight : 0;
        weightedProgress = Math.max(0, Math.min(100, weightedProgress));
        if (isDebugSite) {
            console.log(`\n  CALCULATION:`);
            console.log(`    - totalWeightedProgress (numerator): ${totalWeightedProgress}`);
            console.log(`    - totalWeight (denominator): ${totalWeight}`);
            console.log(`    - weightedProgress (final): ${weightedProgress.toFixed(2)}%`);
            console.log('=== END DEBUG ===\n');
        }
        // Count statuses
        const completedTasks = siteTasks.filter((t)=>t.status === 'completed').length;
        const inProgressTasks = siteTasks.filter((t)=>t.status === 'in-progress').length;
        const notStartedTasks = siteTasks.filter((t)=>t.status === 'not-started').length;
        const delayedTasks = siteTasks.filter((t)=>t.isDelayed).length;
        // Risk score: weighted sum of task risk scores
        let totalWeightedRisk = 0;
        let totalRiskWeight = 0;
        for (const task of siteTasks){
            totalWeightedRisk += task.risk_task * task.task_weight_norm_site;
            totalRiskWeight += task.task_weight_norm_site;
        }
        const riskScore = totalRiskWeight > 0 ? totalWeightedRisk / totalRiskWeight : 0;
        const riskLevel = riskScore >= 40 ? 'high' : riskScore >= 20 ? 'medium' : 'low';
        // Get max dates
        const plannedFinishes = siteTasks.map((t)=>t.planned_finish).filter((d)=>d instanceof Date && d !== null);
        const maxPlannedFinish = plannedFinishes.length > 0 ? new Date(Math.max(...plannedFinishes.map((d)=>d.getTime()))) : null;
        const lastUpdates = siteTasks.map((t)=>t.last_updated).filter((d)=>d instanceof Date && d !== null);
        const maxLastUpdated = lastUpdates.length > 0 ? new Date(Math.max(...lastUpdates.map((d)=>d.getTime()))) : null;
        // Get photo URLs (prefer from first task, or find first non-null)
        const coverPhotoDirectUrl = siteTasks.find((t)=>t.cover_photo_direct_url)?.cover_photo_direct_url || null;
        const photoFolderUrl = siteTasks.find((t)=>t.photo_folder_url)?.photo_folder_url || null;
        const coverPhotoShareUrl = siteTasks.find((t)=>t.cover_photo_share_url)?.cover_photo_share_url || null;
        sites.push({
            siteKey,
            package_id: firstTask.package_id,
            package_name: firstTask.package_name,
            district: firstTask.district,
            site_id: firstTask.site_id,
            site_name: firstTask.site_name,
            tasks: siteTasks,
            totalTasks: siteTasks.length,
            completedTasks,
            inProgressTasks,
            notStartedTasks,
            delayedTasks,
            weightedProgress,
            riskScore,
            riskLevel,
            maxPlannedFinish,
            maxLastUpdated,
            coverPhotoDirectUrl,
            photoFolderUrl,
            coverPhotoShareUrl
        });
    }
    return sites;
}
function computeKPIs(tasks) {
    const uniqueSites = new Set(tasks.map((t)=>t.siteKey));
    // Site-level aggregates for site KPIs
    const siteStatus = new Map();
    tasks.forEach((t)=>{
        const entry = siteStatus.get(t.siteKey) || {
            total: 0,
            completed: 0
        };
        entry.total += 1;
        if (t.status === 'completed') entry.completed += 1;
        siteStatus.set(t.siteKey, entry);
    });
    // Weighted progress (same fix as site progress)
    let totalWeightedProgress = 0;
    let totalWeight = 0;
    for (const task of tasks){
        // CRITICAL FIX: Treat null progress as 0, NOT exclude
        const progress = task.progress_pct ?? 0;
        const weight = task.weight || 1;
        totalWeightedProgress += progress * weight;
        totalWeight += task.weight;
    }
    let overallWeightedProgress = totalWeight > 0 ? totalWeightedProgress / totalWeight : 0;
    overallWeightedProgress = Math.max(0, Math.min(100, overallWeightedProgress));
    const sitesWithCompleted = Array.from(siteStatus.values()).filter((s)=>s.completed > 0).length;
    const sitesFullyCompleted = Array.from(siteStatus.values()).filter((s)=>s.completed === s.total && s.total > 0).length;
    return {
        totalSites: uniqueSites.size,
        totalTasks: tasks.length,
        overallWeightedProgress,
        sitesWithCompleted,
        sitesFullyCompleted,
        delayedTasks: tasks.filter((t)=>t.isDelayed).length,
        notStartedTasks: tasks.filter((t)=>t.status === 'not-started').length,
        inProgressTasks: tasks.filter((t)=>t.status === 'in-progress').length,
        completedTasks: tasks.filter((t)=>t.status === 'completed').length
    };
}
function applyFilters(tasks, filters) {
    let filtered = tasks;
    // Package names
    if (filters.packageNames.length > 0) {
        filtered = filtered.filter((t)=>filters.packageNames.includes(t.package_name));
    }
    // Districts
    if (filters.districts.length > 0) {
        filtered = filtered.filter((t)=>filters.districts.includes(t.district));
    }
    // Site name search
    if (filters.siteNameSearch.trim()) {
        const search = filters.siteNameSearch.toLowerCase();
        filtered = filtered.filter((t)=>t.site_name.toLowerCase().includes(search) || t.site_id.toLowerCase().includes(search));
    }
    // Disciplines
    if (filters.disciplines.length > 0) {
        filtered = filtered.filter((t)=>filters.disciplines.includes(t.discipline));
    }
    // Delay flags
    if (filters.delayFlags.length > 0) {
        filtered = filtered.filter((t)=>t.delay_flag_calc && filters.delayFlags.includes(t.delay_flag_calc));
    }
    // Date range
    if (filters.dateRangeStart) {
        filtered = filtered.filter((t)=>t.planned_start && t.planned_start >= filters.dateRangeStart);
    }
    if (filters.dateRangeEnd) {
        filtered = filtered.filter((t)=>t.planned_finish && t.planned_finish <= filters.dateRangeEnd);
    }
    // Show only delayed
    if (filters.showOnlyDelayed) {
        filtered = filtered.filter((t)=>t.isDelayed);
    }
    return filtered;
}
function getFilterOptions(tasks) {
    const packageNames = Array.from(new Set(tasks.map((t)=>t.package_name))).sort();
    const districts = Array.from(new Set(tasks.map((t)=>t.district))).sort();
    const disciplines = Array.from(new Set(tasks.map((t)=>t.discipline))).sort();
    const delayFlags = Array.from(new Set(tasks.map((t)=>t.delay_flag_calc).filter((d)=>d !== null))).sort();
    return {
        packageNames,
        districts,
        disciplines,
        delayFlags
    };
}
}),
"[project]/src/lib/backend/data-ingestion.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ingestAllSheets",
    ()=>ingestAllSheets
]);
/**
 * Data Ingestion Module
 * Fetches Google Sheets, processes tasks with status computation, deduplicates
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$google$2d$sheets$2d$client$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/backend/google-sheets-client.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataParser.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataProcessor$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataProcessor.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/backend/config.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$google$2d$sheets$2d$client$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$google$2d$sheets$2d$client$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
async function ingestAllSheets() {
    console.log('=== STARTING DATA INGESTION ===');
    const startTime = Date.now();
    // Step 1: Fetch all sheets, compliance data, and IPC data in parallel
    const [sheetsData, complianceData, ipcData] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$google$2d$sheets$2d$client$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["fetchAllSheets"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$google$2d$sheets$2d$client$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["fetchAllComplianceData"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$google$2d$sheets$2d$client$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["fetchAllIPCData"])()
    ]);
    // Convert compliance Map to Record
    const packageCompliance = {};
    complianceData.forEach((value, key)=>{
        packageCompliance[key] = value;
    });
    // Step 2: Map to Task objects
    const rawTasks = [];
    let totalRawRows = 0;
    for (const source of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["SHEET_SOURCES"]){
        const rows = sheetsData.get(source.packageId) || [];
        totalRawRows += rows.length;
        rows.forEach((row)=>{
            const task = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$google$2d$sheets$2d$client$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["mapRowToTask"])(row, source.packageId, source.packageName);
            if (task) {
                rawTasks.push(task);
            }
        });
    }
    console.log(`Mapped ${rawTasks.length} tasks from ${totalRawRows} raw rows`);
    // Step 3: Compute status for each task (adds derived fields)
    const tasksWithStatus = rawTasks.map((task)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataParser$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["computeTaskStatus"])(task));
    // Step 4: Deduplicate by task_uid
    const taskMap = new Map();
    tasksWithStatus.forEach((task)=>{
        if (!taskMap.has(task.task_uid)) {
            taskMap.set(task.task_uid, task);
        }
    });
    const tasks = Array.from(taskMap.values());
    console.log(`Deduplicated to ${tasks.length} unique tasks`);
    // Step 5: Aggregate to sites
    const sites = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataProcessor$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["groupTasksBySite"])(tasks);
    console.log(`Aggregated into ${sites.length} sites`);
    // Step 6: Compute KPIs
    const kpis = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataProcessor$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["computeKPIs"])(tasks);
    // Step 7: Validate data integrity
    validateDataIntegrity(tasks, sites, kpis);
    // Log compliance summary
    const compliantCount = Object.values(packageCompliance).filter((c)=>c.status === 'COMPLIANT').length;
    const nonCompliantCount = Object.values(packageCompliance).filter((c)=>c.status === 'NON_COMPLIANT').length;
    console.log(`Package compliance: ${compliantCount} compliant, ${nonCompliantCount} non-compliant`);
    const endTime = Date.now();
    console.log(`=== INGESTION COMPLETE (${endTime - startTime}ms) ===`);
    return {
        ipcData,
        tasks,
        sites,
        kpis,
        packageCompliance,
        lastRefresh: new Date(),
        source: 'google-sheets',
        _metadata: {
            totalRawRows,
            validTasks: tasks.length,
            uniqueSites: sites.length,
            packages: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["SHEET_SOURCES"].map((s)=>s.packageId)
        }
    };
}
/**
 * Validate data integrity - throw errors if assertions fail
 */ function validateDataIntegrity(tasks, sites, kpis) {
    console.log('=== VALIDATING DATA INTEGRITY ===');
    // Assertion 1: Unique site count
    const uniqueSiteUids = new Set(tasks.map((t)=>t.site_uid));
    if (uniqueSiteUids.size !== sites.length) {
        throw new Error(`Site count mismatch: ${uniqueSiteUids.size} unique site_uids but ${sites.length} aggregated sites`);
    }
    console.log(`✅ Site count: ${sites.length}`);
    // Assertion 2: KPI totalSites matches
    if (kpis.totalSites !== sites.length) {
        throw new Error(`KPI site count mismatch: kpis.totalSites=${kpis.totalSites}, sites.length=${sites.length}`);
    }
    console.log(`✅ KPI totalSites matches: ${kpis.totalSites}`);
    // Assertion 3: Site progress cannot be 100% unless all tasks complete
    const invalidSites = sites.filter((site)=>{
        if (site.weightedProgress >= 99.9) {
            const allComplete = site.tasks.every((t)=>t.status === 'completed');
            return !allComplete;
        }
        return false;
    });
    if (invalidSites.length > 0) {
        throw new Error(`Found ${invalidSites.length} site(s) with 100% progress but incomplete tasks: ${invalidSites.map((s)=>s.site_name).join(', ')}`);
    }
    console.log(`✅ All 100% sites have all tasks completed`);
    // Assertion 4: No negative progress
    const negativeProgress = tasks.filter((t)=>(t.progress_pct ?? 0) < 0);
    if (negativeProgress.length > 0) {
        throw new Error(`Found ${negativeProgress.length} tasks with negative progress`);
    }
    console.log(`✅ No negative progress values`);
    console.log('=== VALIDATION PASSED ===');
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/backend/cache.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "dataCache",
    ()=>dataCache
]);
/**
 * Data Cache Layer
 * Manages in-memory cache with 30-minute auto-refresh
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$data$2d$ingestion$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/backend/data-ingestion.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/backend/config.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$data$2d$ingestion$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$data$2d$ingestion$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
class DataCache {
    data = null;
    refreshTimer = null;
    isRefreshing = false;
    initPromise = null;
    /**
     * Initialize cache and start auto-refresh
     */ async initialize() {
        // If already initialized, return immediately
        if (this.data !== null) {
            console.log('Cache already initialized, skipping...');
            return;
        }
        // If initialization is in progress, wait for it
        if (this.initPromise) {
            console.log('Waiting for ongoing initialization...');
            return this.initPromise;
        }
        // Start initialization
        this.initPromise = (async ()=>{
            try {
                console.log('Initializing data cache...');
                await this.refresh();
                this.startAutoRefresh();
                console.log('✅ Cache initialization complete');
            } catch (error) {
                console.error('❌ Cache initialization failed:', error);
                this.initPromise = null; // Reset so it can be retried
                throw error;
            }
        })();
        return this.initPromise;
    }
    /**
     * Refresh data from Google Sheets
     */ async refresh() {
        if (this.isRefreshing) {
            console.warn('Refresh already in progress, waiting...');
            // Wait for the ongoing refresh to complete (max 60 seconds)
            let attempts = 0;
            while(this.isRefreshing && attempts < 60){
                await new Promise((resolve)=>setTimeout(resolve, 1000));
                attempts++;
            }
            if (this.data) return this.data;
            throw new Error('Refresh timeout - cache data not available');
        }
        this.isRefreshing = true;
        try {
            console.log('Refreshing cache from Google Sheets...');
            const newData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$data$2d$ingestion$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["ingestAllSheets"])();
            this.data = newData;
            console.log(`✅ Cache refreshed successfully at ${newData.lastRefresh.toISOString()}`);
            return newData;
        } catch (error) {
            console.error('❌ Cache refresh failed:', error);
            if (!this.data) {
                throw new Error('Cache refresh failed and no cached data available');
            }
            // Return stale data if refresh fails
            console.warn('Returning stale data due to refresh failure');
            return this.data;
        } finally{
            this.isRefreshing = false;
        }
    }
    /**
     * Start automatic refresh every 30 minutes
     */ startAutoRefresh() {
        if (this.refreshTimer) {
            clearInterval(this.refreshTimer);
        }
        this.refreshTimer = setInterval(async ()=>{
            console.log('Auto-refresh triggered');
            await this.refresh();
        }, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["CONFIG"].cacheIntervalMs);
        console.log(`Auto-refresh enabled (interval: ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$config$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["CONFIG"].cacheIntervalMs / 1000}s)`);
    }
    /**
     * Get all tasks
     */ getTasks() {
        if (!this.data) {
            throw new Error('Cache not initialized');
        }
        return this.data.tasks;
    }
    /**
     * Get all sites
     */ getSites() {
        if (!this.data) {
            throw new Error('Cache not initialized');
        }
        return this.data.sites;
    }
    /**
     * Get filtered sites
     */ getFilteredSites(filters) {
        let sites = this.getSites();
        if (filters.packageId) {
            sites = sites.filter((s)=>s.package_id === filters.packageId);
        }
        if (filters.district) {
            sites = sites.filter((s)=>s.district === filters.district);
        }
        return sites;
    }
    /**
     * Get tasks for a specific site
     */ getTasksBySite(siteUid) {
        return this.getTasks().filter((t)=>t.site_uid === siteUid);
    }
    /**
     * Get full ingested data
     */ getData() {
        if (!this.data) {
            throw new Error('Cache not initialized');
        }
        return this.data;
    }
    /**
     * Get package compliance data
     */ getPackageCompliance() {
        if (!this.data) {
            throw new Error('Cache not initialized');
        }
        return this.data.packageCompliance;
    }
    /**
     * Check if cache is initialized
     */ isInitialized() {
        return this.data !== null;
    }
    /**
     * Stop auto-refresh
     */ stopAutoRefresh() {
        if (this.refreshTimer) {
            clearInterval(this.refreshTimer);
            this.refreshTimer = null;
            console.log('Auto-refresh stopped');
        }
    }
}
const dataCache = new DataCache();
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/pages/api/tasks.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/**
 * API Route: GET /api/tasks
 * Returns task-level data, optionally filtered by site_uid
 */ __turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$cache$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/backend/cache.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$cache$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$cache$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({
            error: 'Method not allowed'
        });
    }
    try {
        // Initialize cache if not already done
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$cache$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["dataCache"].isInitialized()) {
            console.log('[TASKS] Cache not initialized, initializing now...');
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$cache$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["dataCache"].initialize();
            } catch (initError) {
                console.error('[TASKS] Cache initialization failed:', initError);
                return res.status(503).json({
                    error: 'Service initializing',
                    message: 'Cache is being initialized. Please try again in a few seconds.',
                    details: initError instanceof Error ? initError.message : 'Unknown error'
                });
            }
        }
        const { site_uid } = req.query;
        let tasks;
        try {
            if (site_uid) {
                tasks = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$cache$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["dataCache"].getTasksBySite(site_uid);
            } else {
                tasks = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$cache$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["dataCache"].getTasks();
            }
        } catch (cacheError) {
            console.error('[TASKS] Error retrieving tasks from cache:', cacheError);
            return res.status(503).json({
                error: 'Cache error',
                message: 'Failed to retrieve tasks from cache',
                details: cacheError instanceof Error ? cacheError.message : 'Unknown error'
            });
        }
        return res.status(200).json({
            success: true,
            data: tasks,
            count: tasks.length,
            filters: {
                site_uid: site_uid || null
            },
            lastRefresh: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$backend$2f$cache$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["dataCache"].getData().lastRefresh
        });
    } catch (error) {
        console.error('[TASKS] Unexpected error:', error);
        return res.status(500).json({
            error: 'Failed to fetch tasks',
            message: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7bead694._.js.map