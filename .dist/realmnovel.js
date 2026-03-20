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
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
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
Object.defineProperty(exports, "__esModule", { value: true });
var fetch_1 = require("@libs/fetch");
var filterInputs_1 = require("@libs/filterInputs");
var defaultCover_1 = require("@libs/defaultCover");
var novelStatus_1 = require("@libs/novelStatus");

var SITE = 'https://www.realmnovel.com';

// ══════════════════════════════════════════
// App Spoofing: نقلد headers التطبيق الرسمي
// لجلب الفصول كاملة بدون قطع
// ══════════════════════════════════════════
var APP_HEADERS = {
    'User-Agent': 'Realm-Novel-App/2.0 (Android; Mobile)',
    'Accept': 'application/json',
    'Accept-Language': 'ar',
    'x-requested-with': 'com.realmnovel.app',
    'Origin': SITE,
    'Referer': SITE + '/',
};

function apiFetch(url) {
    return (0, fetch_1.fetchApi)(url, { headers: APP_HEADERS });
}

// ══════════════════════════════════════════
// تنظيف محتوى الفصل
// ══════════════════════════════════════════
function cleanContent(content) {
    return content
        .replace(/^[\s\S]*?جدول المحتويات[\s\S]*?\n/, '')
        .replace(/\(مفتاح الاختصار[\s\S]*$/, '')
        .replace(/\n?يمكنك اكمال باقي الفصول[\s\S]*$/i, '')
        .replace(/حقوق الملكية محفوظة[\s\S]*?شكرًا لمن يقرأ في موقعنا\.\s*/g, '')
        .replace(/حقوق \$\$[\s\S]*?-!!\-\s*/g, '')
        .replace(/تابع القراءة في التطبيق[\s\S]*$/i, '')
        .replace(/للاستمرار في القراءة[\s\S]*$/i, '')
        .replace(/اكمل القراءة في[\s\S]*$/i, '')
        .trim();
}

var RealmNovel = /** @class */ (function () {
    function RealmNovel() {
        this.id = 'realmnovel';
        this.name = 'عالم الروايات';
        this.icon = 'src/ar/realmnovel/icon.png';
        this.site = SITE;
        this.version = '1.0.5';
        this.filters = {
            status: {
                label: 'الحالة',
                options: [
                    { label: 'الكل', value: '' },
                    { label: 'مستمرة', value: 'جارية' },
                    { label: 'مكتملة', value: 'مكتملة' },
                ],
                type: filterInputs_1.FilterTypes.Picker,
                value: '',
            },
        };
        this.resolveUrl = function (path) {
            var clean = path.replace(/\|[a-f0-9]+/gi, '');
            return "".concat(SITE).concat(clean.startsWith('/') ? '' : '/').concat(clean);
        };
    }

    // ══════════════════════════════════════════
    // 1. قائمة الروايات
    // ══════════════════════════════════════════
    RealmNovel.prototype.popularNovels = function (pageNo_1, _a) {
        return __awaiter(this, arguments, void 0, function (pageNo, _b) {
            var status, statusQ, res, json;
            var _c;
            var showLatestNovels = _b.showLatestNovels, filters = _b.filters;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        status = ((_c = filters === null || filters === void 0 ? void 0 : filters.status) === null || _c === void 0 ? void 0 : _c.value) || '';
                        statusQ = status ? "&completionStatus=".concat(encodeURIComponent(status)) : '';
                        return [4 /*yield*/, apiFetch("".concat(SITE, "/api/novels?page=").concat(pageNo, "&limit=20").concat(statusQ))];
                    case 1:
                        res = _d.sent();
                        return [4 /*yield*/, res.json()];
                    case 2:
                        json = _d.sent();
                        return [2 /*return*/, (json.novels || []).map(function (n) {
                                var _a;
                                return ({
                                    name: ((_a = n.title) === null || _a === void 0 ? void 0 : _a.trim()) || 'بدون عنوان',
                                    path: "/novel/".concat(n.slug, "|").concat(n._id),
                                    cover: n.cover ? "".concat(SITE).concat(n.cover) : defaultCover_1.defaultCover,
                                });
                            })];
                }
            });
        });
    };

    // ══════════════════════════════════════════
    // 2. بيانات الرواية + الفصول
    // ══════════════════════════════════════════
    RealmNovel.prototype.parseNovel = function (novelPath) {
        return __awaiter(this, void 0, void 0, function () {
            var part, _a, slug, novelId, nData, r, _b, q, r, j, id, total, chapters, i;
            var _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        part = novelPath.replace(/^\/novel\//, '');
                        _a = part.split('|'), slug = _a[0], novelId = _a[1];
                        nData = null;
                        if (!novelId) return [3 /*break*/, 6];
                        _e.label = 1;
                    case 1:
                        _e.trys.push([1, 5, , 6]);
                        return [4 /*yield*/, apiFetch("".concat(SITE, "/api/novels/").concat(novelId))];
                    case 2:
                        r = _e.sent();
                        if (!r.ok) return [3 /*break*/, 4];
                        return [4 /*yield*/, r.json()];
                    case 3:
                        nData = _e.sent();
                        _e.label = 4;
                    case 4: return [3 /*break*/, 6];
                    case 5:
                        _b = _e.sent();
                        return [3 /*break*/, 6];
                    case 6:
                        if (!!(nData === null || nData === void 0 ? void 0 : nData.title)) return [3 /*break*/, 9];
                        q = encodeURIComponent(slug.replace(/-/g, ' '));
                        return [4 /*yield*/, apiFetch("".concat(SITE, "/api/novels?page=1&limit=20&search=").concat(q))];
                    case 7:
                        r = _e.sent();
                        return [4 /*yield*/, r.json()];
                    case 8:
                        j = _e.sent();
                        nData = (j.novels || []).find(function (n) { return n.slug === slug; }) || ((_c = j.novels) === null || _c === void 0 ? void 0 : _c[0]);
                        _e.label = 9;
                    case 9:
                        id = (nData === null || nData === void 0 ? void 0 : nData._id) || novelId || '';
                        total = (nData === null || nData === void 0 ? void 0 : nData.publishedChapters) || (nData === null || nData === void 0 ? void 0 : nData.totalChapters) || 0;
                        chapters = [];
                        for (i = 1; i <= total; i++) {
                            chapters.push({
                                name: "\u0627\u0644\u0641\u0635\u0644 ".concat(i),
                                path: "/novel/".concat(slug, "|").concat(id, "/chapter/").concat(i),
                                chapterNumber: i,
                                releaseTime: null,
                            });
                        }
                        return [2 /*return*/, {
                                path: novelPath,
                                name: ((_d = nData === null || nData === void 0 ? void 0 : nData.title) === null || _d === void 0 ? void 0 : _d.trim()) || slug,
                                cover: (nData === null || nData === void 0 ? void 0 : nData.cover) ? "".concat(SITE).concat(nData.cover) : defaultCover_1.defaultCover,
                                summary: (nData === null || nData === void 0 ? void 0 : nData.description) || '',
                                author: (nData === null || nData === void 0 ? void 0 : nData.author) || '',
                                genres: ((nData === null || nData === void 0 ? void 0 : nData.categories) || [])
                                    .map(function (c) { return c.trim(); })
                                    .filter(Boolean)
                                    .join(', '),
                                status: this.mapStatus(nData === null || nData === void 0 ? void 0 : nData.completionStatus),
                                chapters: chapters,
                            }];
                }
            });
        });
    };

    // ══════════════════════════════════════════
    // 3. نص الفصل
    // ══════════════════════════════════════════
    RealmNovel.prototype.parseChapter = function (chapterPath) {
        return __awaiter(this, void 0, void 0, function () {
            var m, novelId, chapterNum, res, json, content, paragraphs;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        m = chapterPath.match(/\|([a-f0-9]+)\/chapter\/(\d+)/i);
                        novelId = (m === null || m === void 0 ? void 0 : m[1]) || '';
                        chapterNum = (m === null || m === void 0 ? void 0 : m[2]) || '';
                        if (!novelId || !chapterNum)
                            return [2 /*return*/, ''];
                        return [4 /*yield*/, apiFetch("".concat(SITE, "/api/chapters/").concat(novelId, "/").concat(chapterNum))];
                    case 1:
                        res = _a.sent();
                        return [4 /*yield*/, res.json()];
                    case 2:
                        json = _a.sent();
                        content = json.content || '';
                        if (!content)
                            return [2 /*return*/, ''];
                        content = cleanContent(content);
                        paragraphs = content
                            .split(/\r?\n/)
                            .map(function (p) { return p.trim(); })
                            .filter(function (p) { return p.length > 0; });
                        return [2 /*return*/, paragraphs.map(function (p) { return "<p>".concat(p, "</p>"); }).join('\n')];
                }
            });
        });
    };

    // ══════════════════════════════════════════
    // 4. البحث
    // ══════════════════════════════════════════
    RealmNovel.prototype.searchNovels = function (searchTerm, pageNo) {
        return __awaiter(this, void 0, void 0, function () {
            var q, res, json;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        q = encodeURIComponent(searchTerm);
                        return [4 /*yield*/, apiFetch("".concat(SITE, "/api/novels?page=").concat(pageNo, "&limit=20&search=").concat(q))];
                    case 1:
                        res = _a.sent();
                        return [4 /*yield*/, res.json()];
                    case 2:
                        json = _a.sent();
                        return [2 /*return*/, (json.novels || []).map(function (n) {
                                var _a;
                                return ({
                                    name: ((_a = n.title) === null || _a === void 0 ? void 0 : _a.trim()) || 'بدون عنوان',
                                    path: "/novel/".concat(n.slug, "|").concat(n._id),
                                    cover: n.cover ? "".concat(SITE).concat(n.cover) : defaultCover_1.defaultCover,
                                });
                            })];
                }
            });
        });
    };

    RealmNovel.prototype.mapStatus = function (s) {
        if (!s)
            return novelStatus_1.NovelStatus.Unknown;
        if (s.includes('مكتمل') || s.includes('complet'))
            return novelStatus_1.NovelStatus.Completed;
        if (s.includes('جارية') || s.includes('ongoing'))
            return novelStatus_1.NovelStatus.Ongoing;
        if (s.includes('متوقف') || s.includes('hiatus'))
            return novelStatus_1.NovelStatus.OnHiatus;
        return novelStatus_1.NovelStatus.Unknown;
    };

    return RealmNovel;
}());
exports.default = new RealmNovel();
