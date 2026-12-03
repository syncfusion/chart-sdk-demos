"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchAI = void 0;
var sf_ai_schema_1 = require("./sf-ai-schema");
var ai_service_1 = require("../backend/ai-service");
function parseLinesToPoints(text, original) {
    var lines = text.split('\n').filter(function (l) { return l.trim().length; });
    var out = [];
    for (var _i = 0, lines_1 = lines; _i < lines_1.length; _i++) {
        var line = lines_1[_i];
        var _a = line.split(':').map(function (s) { return s.trim(); }), stamp = _a[0], highStr = _a[1], lowStr = _a[2], openStr = _a[3], closeStr = _a[4];
        if (!stamp || !highStr || !lowStr || !openStr || !closeStr)
            continue;
        var _b = stamp.split('-').map(function (n) { return parseInt(n, 10); }), y = _b[0], M = _b[1], d = _b[2];
        var date = new Date(y, M - 1, d);
        var high = parseFloat(highStr);
        var low = parseFloat(lowStr);
        var open_1 = parseFloat(openStr);
        var close_1 = parseFloat(closeStr);
        if ([high, low, open_1, close_1].some(function (v) { return Number.isNaN(v); }))
            continue;
        out.push({ date: date, high: high, low: low, open: open_1, close: close_1 });
    }
    return __spreadArray(__spreadArray([], original, true), out, true);
}
function fetchAI(userPrompt, chart, chartState, originalData) {
    return __awaiter(this, void 0, void 0, function () {
        var schema, systemPrompt, aiOutput, cleanedText, parsed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    schema = (0, sf_ai_schema_1.generateChartSchema)('Chart');
                    systemPrompt = "\nReturn ONLY the cleaned/forecast lines in \"yyyy-MM-dd:High:Low:Open:Close\".\nWe will set series[0].dataSource from your lines. Do not change chart configuration.\n\nCurrent chart state: ".concat(JSON.stringify(chartState), "\nSchema (for reference): ").concat(JSON.stringify(schema), "\n");
                    return [4 /*yield*/, (0, ai_service_1.serverAIRequest)({
                            messages: [
                                { role: 'system', content: systemPrompt },
                                { role: 'user', content: userPrompt },
                            ],
                        })];
                case 1:
                    aiOutput = _a.sent();
                    if (!aiOutput) {
                        return [2 /*return*/, { props: {}, explanation: 'Empty AI output', confidence: 0 }];
                    }
                    cleanedText = aiOutput.includes('```') ? aiOutput.split('```')[1].trim() : aiOutput.trim();
                    parsed = parseLinesToPoints(cleanedText, originalData);
                    return [2 /*return*/, {
                            props: {
                                series: [{ dataSource: parsed }],
                            },
                            includedProps: ['DataSource'],
                            ignoreProps: schema.ignoreProps.default,
                            explanation: 'Appended 35 realistic OHLC rows to dataSource for forecasting.',
                            confidence: 0.95,
                        }];
            }
        });
    });
}
exports.fetchAI = fetchAI;
