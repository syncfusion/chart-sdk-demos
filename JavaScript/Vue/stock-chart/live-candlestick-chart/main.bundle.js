/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./Samples/stock-chart/live-candlestick-chart/main.js":
/*!************************************************************!*\
  !*** ./Samples/stock-chart/live-candlestick-chart/main.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/stock-chart/live-candlestick-chart/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/main.js?");

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, exports, __webpack_require__) => {

eval("// Imports\nvar ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\nexports = ___CSS_LOADER_API_IMPORT___(true);\n// Module\nexports.push([module.id, \"\\n.local-stock-page[data-v-269aa8be] {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  font-family: \\\"Segoe UI\\\", Roboto, Helvetica, Arial, sans-serif;\\n}\\n.local-stock-page .app-header[data-v-269aa8be] {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 4px 2px;\\n  gap: 12px;\\n  flex-wrap: wrap;\\n}\\n.local-stock-page .app-title[data-v-269aa8be] {\\n  margin: 0;\\n  font-size: 20px;\\n  font-weight: 600;\\n  line-height: 1.4;\\n}\\n.local-stock-page .app-subtitle[data-v-269aa8be] {\\n  display: block;\\n  margin-top: 2px;\\n  font-size: 12px;\\n  line-height: 1.5;\\n}\\n.local-stock-page .connection-status[data-v-269aa8be] {\\n  display: inline-flex;\\n  align-items: center;\\n  justify-content: center;\\n  padding: 5px 12px;\\n  border-radius: 14px;\\n  font-size: 12px;\\n  font-weight: 500;\\n  white-space: nowrap;\\n}\\n.local-stock-page .connection-status.connecting[data-v-269aa8be] {\\n  color: #92400e;\\n}\\n.local-stock-page .connection-status.error[data-v-269aa8be] {\\n  color: #991b1b;\\n}\\n.local-stock-page .info-panel[data-v-269aa8be] {\\n  display: grid;\\n  grid-template-columns: repeat(5, minmax(0, 1fr));\\n  gap: 12px;\\n  padding: 16px 20px;\\n  border: 1px solid #e5e7eb;\\n  border-radius: 8px;\\n}\\n.local-stock-page .info-cell[data-v-269aa8be] {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 5px;\\n  min-width: 0;\\n}\\n.local-stock-page .info-label[data-v-269aa8be] {\\n  font-size: 11px;\\n  font-weight: 500;\\n  letter-spacing: 0.5px;\\n  text-transform: uppercase;\\n}\\n.local-stock-page .info-value[data-v-269aa8be] {\\n  overflow: hidden;\\n  font-size: 18px;\\n  font-weight: 600;\\n  text-overflow: ellipsis;\\n  white-space: nowrap;\\n}\\n.local-stock-page .chart-shell[data-v-269aa8be] {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 6px;\\n}\\n.local-stock-page .status-row[data-v-269aa8be] {\\n  display: flex;\\n  align-items: center;\\n  gap: 8px;\\n  padding: 0 2px;\\n  font-size: 12px;\\n  flex-wrap: wrap;\\n}\\n@media (max-width: 720px) {\\n.local-stock-page .app-header[data-v-269aa8be] {\\n    align-items: flex-start;\\n    flex-direction: column;\\n}\\n.local-stock-page .info-panel[data-v-269aa8be] {\\n    grid-template-columns: repeat(2, minmax(0, 1fr));\\n    padding: 12px 16px;\\n}\\n.local-stock-page .info-value[data-v-269aa8be] {\\n    font-size: 16px;\\n}\\n}\\n@media (max-width: 420px) {\\n.local-stock-page .info-panel[data-v-269aa8be] {\\n    grid-template-columns: 1fr;\\n}\\n}\\n\", \"\",{\"version\":3,\"sources\":[\"App.vue\"],\"names\":[],\"mappings\":\";AACA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;EACT,6DAA6D;AAC/D;AACA;EACE,aAAa;EACb,8BAA8B;EAC9B,mBAAmB;EACnB,gBAAgB;EAChB,SAAS;EACT,eAAe;AACjB;AACA;EACE,SAAS;EACT,eAAe;EACf,gBAAgB;EAChB,gBAAgB;AAClB;AACA;EACE,cAAc;EACd,eAAe;EACf,eAAe;EACf,gBAAgB;AAClB;AACA;EACE,oBAAoB;EACpB,mBAAmB;EACnB,uBAAuB;EACvB,iBAAiB;EACjB,mBAAmB;EACnB,eAAe;EACf,gBAAgB;EAChB,mBAAmB;AACrB;AACA;EACE,cAAc;AAChB;AACA;EACE,cAAc;AAChB;AACA;EACE,aAAa;EACb,gDAAgD;EAChD,SAAS;EACT,kBAAkB;EAClB,yBAAyB;EACzB,kBAAkB;AACpB;AACA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,YAAY;AACd;AACA;EACE,eAAe;EACf,gBAAgB;EAChB,qBAAqB;EACrB,yBAAyB;AAC3B;AACA;EACE,gBAAgB;EAChB,eAAe;EACf,gBAAgB;EAChB,uBAAuB;EACvB,mBAAmB;AACrB;AACA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;AACA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,cAAc;EACd,eAAe;EACf,eAAe;AACjB;AACA;AACA;IACI,uBAAuB;IACvB,sBAAsB;AAC1B;AACA;IACI,gDAAgD;IAChD,kBAAkB;AACtB;AACA;IACI,eAAe;AACnB;AACA;AACA;AACA;IACI,0BAA0B;AAC9B;AACA\",\"file\":\"App.vue\",\"sourcesContent\":[\"\\n.local-stock-page[data-v-269aa8be] {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  font-family: \\\"Segoe UI\\\", Roboto, Helvetica, Arial, sans-serif;\\n}\\n.local-stock-page .app-header[data-v-269aa8be] {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 4px 2px;\\n  gap: 12px;\\n  flex-wrap: wrap;\\n}\\n.local-stock-page .app-title[data-v-269aa8be] {\\n  margin: 0;\\n  font-size: 20px;\\n  font-weight: 600;\\n  line-height: 1.4;\\n}\\n.local-stock-page .app-subtitle[data-v-269aa8be] {\\n  display: block;\\n  margin-top: 2px;\\n  font-size: 12px;\\n  line-height: 1.5;\\n}\\n.local-stock-page .connection-status[data-v-269aa8be] {\\n  display: inline-flex;\\n  align-items: center;\\n  justify-content: center;\\n  padding: 5px 12px;\\n  border-radius: 14px;\\n  font-size: 12px;\\n  font-weight: 500;\\n  white-space: nowrap;\\n}\\n.local-stock-page .connection-status.connecting[data-v-269aa8be] {\\n  color: #92400e;\\n}\\n.local-stock-page .connection-status.error[data-v-269aa8be] {\\n  color: #991b1b;\\n}\\n.local-stock-page .info-panel[data-v-269aa8be] {\\n  display: grid;\\n  grid-template-columns: repeat(5, minmax(0, 1fr));\\n  gap: 12px;\\n  padding: 16px 20px;\\n  border: 1px solid #e5e7eb;\\n  border-radius: 8px;\\n}\\n.local-stock-page .info-cell[data-v-269aa8be] {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 5px;\\n  min-width: 0;\\n}\\n.local-stock-page .info-label[data-v-269aa8be] {\\n  font-size: 11px;\\n  font-weight: 500;\\n  letter-spacing: 0.5px;\\n  text-transform: uppercase;\\n}\\n.local-stock-page .info-value[data-v-269aa8be] {\\n  overflow: hidden;\\n  font-size: 18px;\\n  font-weight: 600;\\n  text-overflow: ellipsis;\\n  white-space: nowrap;\\n}\\n.local-stock-page .chart-shell[data-v-269aa8be] {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 6px;\\n}\\n.local-stock-page .status-row[data-v-269aa8be] {\\n  display: flex;\\n  align-items: center;\\n  gap: 8px;\\n  padding: 0 2px;\\n  font-size: 12px;\\n  flex-wrap: wrap;\\n}\\n@media (max-width: 720px) {\\n.local-stock-page .app-header[data-v-269aa8be] {\\n    align-items: flex-start;\\n    flex-direction: column;\\n}\\n.local-stock-page .info-panel[data-v-269aa8be] {\\n    grid-template-columns: repeat(2, minmax(0, 1fr));\\n    padding: 12px 16px;\\n}\\n.local-stock-page .info-value[data-v-269aa8be] {\\n    font-size: 16px;\\n}\\n}\\n@media (max-width: 420px) {\\n.local-stock-page .info-panel[data-v-269aa8be] {\\n    grid-template-columns: 1fr;\\n}\\n}\\n\"]}]);\n// Exports\nmodule.exports = exports;\n\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/App.vue?./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./Samples/stock-chart/live-candlestick-chart/theme-color.ts":
/*!*******************************************************************!*\
  !*** ./Samples/stock-chart/live-candlestick-chart/theme-color.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadStockChartTheme: () => (/* binding */ loadStockChartTheme)\n/* harmony export */ });\nvar loadStockChartTheme = function (args, isGradient) {\n    var selectedTheme = location.hash.split(\"/\")[1];\n    selectedTheme = selectedTheme ? selectedTheme : \"Tailwind3\";\n    var theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1))\n        .replace(/-dark/i, \"Dark\")\n        .replace(/light/i, \"Light\")\n        .replace(/contrast/i, \"Contrast\")\n        .replace(/-highContrast/i, \"HighContrast\");\n    if (args) {\n        args.stockChart.theme = theme;\n        return isGradient ? selectedTheme : args.stockChart.theme;\n    }\n    else if (isGradient && !args) {\n        return selectedTheme;\n    }\n    else {\n        return theme;\n    }\n};\n\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/theme-color.ts?");

/***/ }),

/***/ "./Samples/stock-chart/live-candlestick-chart/App.vue":
/*!************************************************************!*\
  !*** ./Samples/stock-chart/live-candlestick-chart/App.vue ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_269aa8be_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=269aa8be&scoped=true */ \"./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=template&id=269aa8be&scoped=true\");\n/* harmony import */ var _App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=js */ \"./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=script&lang=js\");\n/* harmony import */ var _App_vue_vue_type_style_index_0_id_269aa8be_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css */ \"./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n;\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])(_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_269aa8be_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render],['__scopeId',\"data-v-269aa8be\"],['__file',\"Samples/stock-chart/live-candlestick-chart/App.vue\"]])\n/* hot reload */\nif (false) {}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/App.vue?");

/***/ }),

/***/ "./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=script&lang=js":
/*!********************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=script&lang=js ***!
  \********************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _syncfusion_ej2_vue_charts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @syncfusion/ej2-vue-charts */ \"./node_modules/@syncfusion/ej2-vue-charts/index.js\");\n/* harmony import */ var _theme_color__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./theme-color */ \"./Samples/stock-chart/live-candlestick-chart/theme-color.ts\");\n\n\n\n\nconst ONE_MINUTE_MS = 60 * 1000;\nconst UPDATE_INTERVAL_MS = 100;\nconst UPDATES_PER_CANDLE = 10;\nconst UPDATE_ANIMATION_DURATION = 0;\nconst ADD_ANIMATION_DURATION = 100;\nconst PRICE_MOVEMENT_MULTIPLIER = 2;\nconst INITIAL_CANDLE_COUNT = 120;\nconst INITIAL_PRICE = 375;\n\nconst ELEMENT_IDS = {\n  stockChart: \"liveCandlestickChart\",\n  connectionStatus: \"connection-status\",\n  candleStatus: \"candle-status\",\n  openValue: \"open-value\",\n  highValue: \"high-value\",\n  lowValue: \"low-value\",\n  closeValue: \"close-value\",\n  volumeValue: \"volume-value\"\n};\n\nfunction setElementValue(elementId, value) {\n  const element = document.getElementById(elementId);\n\n  if (element) {\n    element.textContent = value;\n  }\n}\n\nfunction updateConnectionStatus(message, statusClass) {\n  const element = document.getElementById(ELEMENT_IDS.connectionStatus);\n\n  if (!element) {\n    return;\n  }\n\n  element.textContent = message;\n  element.className = \"connection-status \" + statusClass;\n}\n\nfunction formatPrice(value) {\n  if (!isFinite(value)) {\n    return \"—\";\n  }\n\n  return Number(value).toFixed(2);\n}\n\nfunction formatVolume(value) {\n  if (!isFinite(value)) {\n    return \"—\";\n  }\n\n  return Number(value).toFixed(4);\n}\n\nfunction updateMarketValues(candle, status) {\n  if (!candle) {\n    return;\n  }\n\n  setElementValue(ELEMENT_IDS.openValue, formatPrice(candle.open));\n  setElementValue(ELEMENT_IDS.highValue, formatPrice(candle.high));\n  setElementValue(ELEMENT_IDS.lowValue, formatPrice(candle.low));\n  setElementValue(ELEMENT_IDS.closeValue, formatPrice(candle.close));\n  setElementValue(ELEMENT_IDS.volumeValue, formatVolume(candle.volume));\n  setElementValue(ELEMENT_IDS.candleStatus, status);\n}\n\n/**\n * Round a number to four decimal places.\n */\nfunction correctFloat(value) {\n  return Number(value.toFixed(4));\n}\n\n/**\n * Return a random number between the supplied minimum and maximum.\n */\nfunction randomBetween(minimum, maximum) {\n  return minimum + Math.random() * (maximum - minimum);\n}\n\n/**\n * Return the timestamp representing the start of the current minute.\n */\nfunction getCurrentMinute() {\n  return Math.floor(Date.now() / ONE_MINUTE_MS) * ONE_MINUTE_MS;\n}\n\n/**\n * Build a single historical OHLCV candle.\n */\nfunction createHistoricalCandle(timestamp, openingPrice) {\n  const movement = randomBetween(-1.5, 1.5);\n  const close = correctFloat(Math.max(1, openingPrice + movement));\n  const high = correctFloat(\n    Math.max(openingPrice, close) + randomBetween(0.05, 0.7)\n  );\n  const low = correctFloat(\n    Math.max(1, Math.min(openingPrice, close) - randomBetween(0.05, 0.7))\n  );\n\n  return {\n    x: new Date(timestamp),\n    open: correctFloat(openingPrice),\n    high: high,\n    low: low,\n    close: close,\n    volume: correctFloat(randomBetween(1, 30))\n  };\n}\n\n/**\n * Build an updated version of the current in-progress candle.\n */\nfunction createUpdatedCandle(currentCandle) {\n  const movement = correctFloat(\n    (Math.random() - 0.5) * PRICE_MOVEMENT_MULTIPLIER\n  );\n  const newClose = correctFloat(\n    Math.max(1, currentCandle.close + movement)\n  );\n\n  return {\n    x: currentCandle.x,\n    open: currentCandle.open,\n    high: correctFloat(Math.max(currentCandle.high, newClose)),\n    low: correctFloat(Math.min(currentCandle.low, newClose)),\n    close: newClose,\n    volume: correctFloat(currentCandle.volume + randomBetween(0.01, 0.3))\n  };\n}\n\n/**\n * Build the next one-minute candle, opening at the previous close.\n */\nfunction createNewCandle(previousCandle) {\n  const openingPrice = previousCandle.close;\n\n  return {\n    x: new Date(previousCandle.x.getTime() + ONE_MINUTE_MS),\n    open: openingPrice,\n    high: openingPrice,\n    low: openingPrice,\n    close: openingPrice,\n    volume: correctFloat(randomBetween(0.1, 1))\n  };\n}\n\n/**\n * Create the initial historical candle collection.\n */\nfunction createInitialLocalData() {\n  const currentMinute = getCurrentMinute();\n  const startingTime =\n    currentMinute - (INITIAL_CANDLE_COUNT - 1) * ONE_MINUTE_MS;\n  const data = [];\n  let price = INITIAL_PRICE;\n\n  for (let index = 0; index < INITIAL_CANDLE_COUNT; index++) {\n    const timestamp = startingTime + index * ONE_MINUTE_MS;\n    const candle = createHistoricalCandle(timestamp, price);\n\n    data.push(candle);\n    price = candle.close;\n  }\n\n  return data;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\n  name: \"LiveCandlestickChart\",\n\n  components: {\n    \"ejs-stockchart\": _syncfusion_ej2_vue_charts__WEBPACK_IMPORTED_MODULE_0__.StockChartComponent,\n    \"e-stockchart-series-collection\": _syncfusion_ej2_vue_charts__WEBPACK_IMPORTED_MODULE_0__.StockChartSeriesCollectionDirective,\n    \"e-stockchart-series\": _syncfusion_ej2_vue_charts__WEBPACK_IMPORTED_MODULE_0__.StockChartSeriesDirective\n  },\n\n  provide: {\n    stockChart: [\n      _syncfusion_ej2_vue_charts__WEBPACK_IMPORTED_MODULE_0__.DateTime,\n      _syncfusion_ej2_vue_charts__WEBPACK_IMPORTED_MODULE_0__.Export,\n      _syncfusion_ej2_vue_charts__WEBPACK_IMPORTED_MODULE_0__.CandleSeries,\n      _syncfusion_ej2_vue_charts__WEBPACK_IMPORTED_MODULE_0__.LastValueLabel\n    ]\n  },\n\n  data() {\n    return {\n      seriesData: createInitialLocalData(),\n      updateIndex: 0,\n      updateTimer: null,\n      updateInstanceId: 0,\n      isPageClosing: false,\n      theme: (0,_theme_color__WEBPACK_IMPORTED_MODULE_1__.loadStockChartTheme)(),\n      title: \"Real-Time Stock Market Data\",\n      primaryXAxis: {\n        valueType: \"DateTime\",\n        intervalType: \"Auto\",\n        labelFormat: \"HH:mm\",\n        lineStyle: {\n          color: \"transparent\"\n        },\n        crosshairTooltip: {\n          enable: false\n        }\n      },\n      primaryYAxis: {\n        labelPosition: \"Outside\",\n        lineStyle: {\n          color: \"transparent\"\n        },\n        majorTickLines: {\n          color: \"transparent\",\n          height: 0\n        },\n        crosshairTooltip: {\n          enable: false\n        }\n      },\n      chartArea: {\n        border: {\n          width: 0\n        }\n      },\n      crosshair: {\n        enable: false\n      },\n      tooltip: {\n        enable: false\n      },\n      seriesType: [],\n      indicatorType: [],\n      trendlineType: [],\n      periods: [\n        {\n          text: \"15m\",\n          interval: 15,\n          intervalType: \"Minutes\"\n        },\n        {\n          text: \"1h\",\n          interval: 1,\n          intervalType: \"Hours\",\n          selected: true\n        },\n        {\n          text: \"All\"\n        }\n      ],\n      enableCustomRange: false,\n      border: {\n        width: 1\n      },\n      animation: {\n        enable: false\n      },\n      lastValueLabel: {\n        enable: true,\n        background: \"#FF7F7F\",\n        dashArray: \"3,2\",\n        lineWidth: 0.5,\n        font: {\n          color: \"#ffffff\",\n          size: \"11px\"\n        }\n      }\n    };\n  },\n\n  mounted() {\n    this.isPageClosing = false;\n\n    updateConnectionStatus(\"Local data ready\", \"connected\");\n\n    const lastCandle = this.seriesData.length\n      ? this.seriesData[this.seriesData.length - 1]\n      : null;\n\n    updateMarketValues(\n      lastCandle,\n      this.seriesData.length\n        ? \"Local data loaded\"\n        : \"No local data available\"\n    );\n\n    window.addEventListener(\"beforeunload\", this.handleBeforeUnload);\n  },\n\n  beforeUnmount() {\n    /*\n     * Stop the timer before Vue destroys the StockChart wrapper and\n     * Syncfusion clears the underlying Chart series references.\n     */\n    this.disposeSample();\n    window.removeEventListener(\"beforeunload\", this.handleBeforeUnload);\n  },\n\n  methods: {\n    /**\n     * Return the underlying EJ2 StockChart instance.\n     */\n    getStockChartInstance() {\n      const stockChartReference = this.$refs && this.$refs.stockChart;\n\n      if (!stockChartReference) {\n        return null;\n      }\n\n      const instances = stockChartReference.ej2Instances;\n\n      if (Array.isArray(instances)) {\n        return instances.length ? instances[0] : null;\n      }\n\n      return instances || stockChartReference;\n    },\n\n    /**\n     * Return whether the StockChart and its inner Chart remain mounted.\n     */\n    isChartAvailable() {\n      if (this.isPageClosing) {\n        return false;\n      }\n\n      const chartElement = document.getElementById(ELEMENT_IDS.stockChart);\n\n      if (!chartElement || !chartElement.isConnected) {\n        return false;\n      }\n\n      const stockChart = this.getStockChartInstance();\n\n      if (!stockChart || stockChart.isDestroyed) {\n        return false;\n      }\n\n      const innerChart = stockChart.chart;\n\n      return Boolean(\n        innerChart &&\n        !innerChart.isDestroyed &&\n        innerChart.element &&\n        innerChart.element.isConnected\n      );\n    },\n\n    /**\n     * Resolve a Candle series whose parent Chart is still active.\n     */\n    getCandleSeries() {\n      if (!this.isChartAvailable()) {\n        return null;\n      }\n\n      try {\n        const stockChart = this.getStockChartInstance();\n        const innerChart = stockChart.chart;\n        const stockSeries =\n          stockChart.series && stockChart.series.length\n            ? stockChart.series[0]\n            : null;\n\n        if (\n          stockSeries &&\n          stockSeries.chart &&\n          !stockSeries.chart.isDestroyed &&\n          typeof stockSeries.setData === \"function\" &&\n          typeof stockSeries.addPoint === \"function\"\n        ) {\n          return stockSeries;\n        }\n\n        const innerSeries =\n          innerChart.series && innerChart.series.length\n            ? innerChart.series[0]\n            : null;\n\n        if (\n          innerSeries &&\n          innerSeries.chart &&\n          !innerSeries.chart.isDestroyed &&\n          typeof innerSeries.setData === \"function\" &&\n          typeof innerSeries.addPoint === \"function\"\n        ) {\n          return innerSeries;\n        }\n      } catch (error) {\n        return null;\n      }\n\n      return null;\n    },\n\n    /**\n     * Replace the current Candle point.\n     */\n    updateCurrentPoint(candle) {\n      const series = this.getCandleSeries();\n\n      if (!series) {\n        return false;\n      }\n\n      try {\n        series.setData(candle, UPDATE_ANIMATION_DURATION);\n        return true;\n      } catch (error) {\n        /*\n         * The StockChart may have entered its destruction cycle after\n         * getCandleSeries() completed but before setData() was called.\n         */\n        this.stopDynamicUpdates();\n        return false;\n      }\n    },\n\n    /**\n     * Append a new Candle point.\n     */\n    addNewPoint(candle) {\n      const series = this.getCandleSeries();\n\n      if (!series) {\n        return false;\n      }\n\n      try {\n        series.addPoint(candle, ADD_ANIMATION_DURATION);\n        return true;\n      } catch (error) {\n        /*\n         * The StockChart may have entered its destruction cycle after\n         * getCandleSeries() completed but before addPoint() was called.\n         */\n        this.stopDynamicUpdates();\n        return false;\n      }\n    },\n\n    /**\n     * Update the current candle or append a new candle.\n     */\n    processDynamicUpdate(instanceId) {\n      if (\n        instanceId !== this.updateInstanceId ||\n        this.isPageClosing\n      ) {\n        return;\n      }\n\n      if (!this.isChartAvailable()) {\n        this.stopDynamicUpdates();\n        return;\n      }\n\n      if (!this.seriesData.length || !this.getCandleSeries()) {\n        return;\n      }\n\n      const lastIndex = this.seriesData.length - 1;\n      const currentCandle = this.seriesData[lastIndex];\n      const shouldAddNewCandle =\n        this.updateIndex > 0 &&\n        this.updateIndex % UPDATES_PER_CANDLE === 0;\n\n      if (shouldAddNewCandle) {\n        const newCandle = createNewCandle(currentCandle);\n\n        /*\n         * Update the EJ2 series before mutating the local array. If the\n         * chart is being destroyed, the local state remains unchanged.\n         */\n        if (!this.addNewPoint(newCandle)) {\n          return;\n        }\n\n        this.seriesData.push(newCandle);\n        updateMarketValues(\n          newCandle,\n          \"New simulated one-minute candle\"\n        );\n      } else {\n        const updatedCandle = createUpdatedCandle(currentCandle);\n\n        if (!this.updateCurrentPoint(updatedCandle)) {\n          return;\n        }\n\n        this.seriesData[lastIndex] = updatedCandle;\n        updateMarketValues(\n          updatedCandle,\n          \"Current candle updated\"\n        );\n      }\n\n      this.updateIndex++;\n    },\n\n    /**\n     * Start a new update interval for the active chart instance.\n     */\n    startDynamicUpdates() {\n      this.stopDynamicUpdates();\n\n      if (this.isPageClosing || !this.getCandleSeries()) {\n        return;\n      }\n\n      const instanceId = ++this.updateInstanceId;\n\n      this.updateTimer = window.setInterval(() => {\n        this.processDynamicUpdate(instanceId);\n      }, UPDATE_INTERVAL_MS);\n    },\n\n    /**\n     * Stop the current interval and invalidate its queued callbacks.\n     */\n    stopDynamicUpdates() {\n      this.updateInstanceId++;\n\n      if (this.updateTimer !== null) {\n        window.clearInterval(this.updateTimer);\n        this.updateTimer = null;\n      }\n    },\n\n    /**\n     * Apply the selected Syncfusion theme.\n     */\n    load(args) {\n      (0,_theme_color__WEBPACK_IMPORTED_MODULE_1__.loadStockChartTheme)(args);\n    },\n\n    /**\n     * Start dynamic updates after the StockChart has rendered its series.\n     *\n     * loaded can fire again when the chart is refreshed. Starting through\n     * this method clears the previous interval before creating a new one.\n     */\n    loaded() {\n      if (this.isPageClosing || !this.isChartAvailable()) {\n        return;\n      }\n\n      this.startDynamicUpdates();\n    },\n\n    /**\n     * Dispose resources owned by this Vue component.\n     *\n     * Vue and the Syncfusion Vue wrapper remain responsible for destroying\n     * the StockChart component itself.\n     */\n    disposeSample() {\n      if (this.isPageClosing) {\n        this.stopDynamicUpdates();\n        return;\n      }\n\n      this.isPageClosing = true;\n      this.stopDynamicUpdates();\n      this.updateIndex = 0;\n    },\n\n    /**\n     * Handle browser unload with the same centralized cleanup.\n     */\n    handleBeforeUnload() {\n      this.disposeSample();\n    }\n  }\n});\n\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/App.vue?./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=script&lang=js":
/*!************************************************************************************!*\
  !*** ./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=script&lang=js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=js */ \"./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=script&lang=js\");\n \n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/App.vue?");

/***/ }),

/***/ "./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=template&id=269aa8be&scoped=true":
/*!******************************************************************************************************!*\
  !*** ./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=template&id=269aa8be&scoped=true ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_269aa8be_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_269aa8be_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=269aa8be&scoped=true */ \"./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=template&id=269aa8be&scoped=true\");\n\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/App.vue?");

/***/ }),

/***/ "./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css":
/*!********************************************************************************************************************!*\
  !*** ./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css ***!
  \********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_269aa8be_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader/index.js!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css */ \"./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css\");\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_269aa8be_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_269aa8be_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};\n/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_269aa8be_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== \"default\") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_269aa8be_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__[__WEBPACK_IMPORT_KEY__]\n/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);\n\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/App.vue?");

/***/ }),

/***/ "./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=template&id=269aa8be&scoped=true":
/*!************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=template&id=269aa8be&scoped=true ***!
  \************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\n\nconst _hoisted_1 = { class: \"control-section\" }\nconst _hoisted_2 = { class: \"local-stock-page\" }\nconst _hoisted_3 = { class: \"chart-shell\" }\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n  const _component_e_stockchart_series = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"e-stockchart-series\")\n  const _component_e_stockchart_series_collection = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"e-stockchart-series-collection\")\n  const _component_ejs_stockchart = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"ejs-stockchart\")\n\n  return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", _hoisted_1, [\n    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_2, [\n      _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { class: \"app-header\" }, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", null, [\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"h1\", { class: \"app-title\" }, \"Real-Time Candlestick Chart\"),\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"app-subtitle\" }, \" Syncfusion EJ2 StockChart · Simulated one-minute OHLCV data streaming \")\n        ]),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", {\n          id: \"connection-status\",\n          class: \"connection-status connecting\",\n          role: \"status\",\n          \"aria-live\": \"polite\"\n        }, \" Initializing local data \")\n      ], -1 /* HOISTED */)),\n      _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div class=\\\"info-panel\\\" aria-label=\\\"Current candlestick OHLCV values\\\" data-v-269aa8be><div class=\\\"info-cell\\\" data-v-269aa8be><span class=\\\"info-label\\\" data-v-269aa8be>Open</span><span id=\\\"open-value\\\" class=\\\"info-value\\\" aria-label=\\\"Current candle open value\\\" data-v-269aa8be>—</span></div><div class=\\\"info-cell\\\" data-v-269aa8be><span class=\\\"info-label\\\" data-v-269aa8be>High</span><span id=\\\"high-value\\\" class=\\\"info-value\\\" aria-label=\\\"Current candle high value\\\" data-v-269aa8be>—</span></div><div class=\\\"info-cell\\\" data-v-269aa8be><span class=\\\"info-label\\\" data-v-269aa8be>Low</span><span id=\\\"low-value\\\" class=\\\"info-value\\\" aria-label=\\\"Current candle low value\\\" data-v-269aa8be>—</span></div><div class=\\\"info-cell\\\" data-v-269aa8be><span class=\\\"info-label\\\" data-v-269aa8be>Close</span><span id=\\\"close-value\\\" class=\\\"info-value\\\" aria-label=\\\"Current candle close value\\\" data-v-269aa8be>—</span></div><div class=\\\"info-cell\\\" data-v-269aa8be><span class=\\\"info-label\\\" data-v-269aa8be>Volume</span><span id=\\\"volume-value\\\" class=\\\"info-value\\\" aria-label=\\\"Current candle volume value\\\" data-v-269aa8be>—</span></div></div>\", 1)),\n      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_3, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_stockchart, {\n          ref: \"stockChart\",\n          id: \"liveCandlestickChart\",\n          primaryXAxis: $data.primaryXAxis,\n          primaryYAxis: $data.primaryYAxis,\n          chartArea: $data.chartArea,\n          crosshair: $data.crosshair,\n          tooltip: $data.tooltip,\n          title: $data.title,\n          seriesType: $data.seriesType,\n          indicatorType: $data.indicatorType,\n          trendlineType: $data.trendlineType,\n          periods: $data.periods,\n          enableCustomRange: $data.enableCustomRange,\n          load: $options.load,\n          loaded: $options.loaded,\n          theme: $data.theme\n        }, {\n          default: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(() => [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_e_stockchart_series_collection, null, {\n              default: (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(() => [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_e_stockchart_series, {\n                  dataSource: $data.seriesData,\n                  type: \"Candle\",\n                  xName: \"x\",\n                  open: \"open\",\n                  high: \"high\",\n                  low: \"low\",\n                  close: \"close\",\n                  volume: \"volume\",\n                  name: \"Local dynamic data\",\n                  bullFillColor: \"#90EE90\",\n                  bearFillColor: \"#FF7F7F\",\n                  enableSolidCandles: true,\n                  border: $data.border,\n                  animation: $data.animation,\n                  lastValueLabel: $data.lastValueLabel\n                }, null, 8 /* PROPS */, [\"dataSource\", \"border\", \"animation\", \"lastValueLabel\"])\n              ]),\n              _: 1 /* STABLE */\n            })\n          ]),\n          _: 1 /* STABLE */\n        }, 8 /* PROPS */, [\"primaryXAxis\", \"primaryYAxis\", \"chartArea\", \"crosshair\", \"tooltip\", \"title\", \"seriesType\", \"indicatorType\", \"trendlineType\", \"periods\", \"enableCustomRange\", \"load\", \"loaded\", \"theme\"]),\n        _cache[0] || (_cache[0] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", {\n          class: \"status-row\",\n          \"aria-live\": \"polite\"\n        }, [\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"info-label\" }, \"Last candle status\"),\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { id: \"candle-status\" }, \"Initializing data stream\")\n        ], -1 /* HOISTED */))\n      ])\n    ]),\n    _cache[3] || (_cache[3] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"action-description\\\" data-v-269aa8be><p data-v-269aa8be> This <a target=\\\"_blank\\\" rel=\\\"noopener noreferrer\\\" href=\\\"https://www.syncfusion.com/vue-components/vue-stock-chart\\\" aria-label=\\\"Vue Stock Chart with simulated real-time local data\\\" data-v-269aa8be> Vue Stock Chart </a> example demonstrates a <strong data-v-269aa8be>real-time candlestick chart</strong> driven by continuously updated local data. The chart starts with 120 simulated one-minute OHLCV candles and then dynamically updates the active candle or appends a new candle using <code data-v-269aa8be>series.setData()</code> and <code data-v-269aa8be>series.addPoint()</code>. </p></div><div id=\\\"description\\\" data-v-269aa8be><p data-v-269aa8be> In this example, the chart uses a plain in-memory array as its data source, so no network request is required. A timer simulates a real-time stock data stream by generating frequent price updates for one-minute OHLCV candles. </p><p data-v-269aa8be>Each generated record is processed in one of the following ways:</p><ul data-v-269aa8be><li data-v-269aa8be> When the generated record has the <strong data-v-269aa8be>same timestamp</strong> as the latest candle, the existing candle is updated using <code data-v-269aa8be>series.setData(candle, 0)</code>. Animation is disabled for this operation because updates occur frequently. </li><li data-v-269aa8be> When the generated record has a <strong data-v-269aa8be>newer timestamp</strong>, a new one-minute candlestick is appended using <code data-v-269aa8be>series.addPoint(candle, 100)</code> with a short animation. </li></ul><p data-v-269aa8be> The open, high, low, close, and volume values shown above the chart represent the latest simulated candle. The values are refreshed whenever the local data stream updates the active candle or adds a new one. </p><p data-v-269aa8be> You can replace the simulated data returned by the initial data generator with data from an API, WebSocket, or another local data source. The same update logic can be used to build real-time stock market visualizations, financial dashboards, and live trading charts. </p><br data-v-269aa8be><p style=\\\"font-weight:500;\\\" data-v-269aa8be><b data-v-269aa8be>Injecting Module</b></p><p data-v-269aa8be> The Stock Chart component features are segregated into individual feature-wise modules. To use the date-time axis and candlestick series, inject the <code data-v-269aa8be>DateTime</code> and <code data-v-269aa8be>CandleSeries</code> modules using <code data-v-269aa8be>provide: { stockChart: [DateTime, CandleSeries] }</code>. </p><p data-v-269aa8be> To display the latest data value on the chart axis, inject the <code data-v-269aa8be>LastValueLabel</code> module. To enable the export menu, inject the <code data-v-269aa8be>Export</code> module. </p><p data-v-269aa8be> More information about configuring the Stock Chart component is available in the <a target=\\\"_blank\\\" rel=\\\"noopener noreferrer\\\" href=\\\"https://ej2.syncfusion.com/vue/documentation/stock-chart/getting-started\\\" aria-label=\\\"Navigate to the Vue Stock Chart getting started documentation\\\" data-v-269aa8be> Stock Chart documentation </a>. </p></div>\", 2))\n  ]))\n}\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/App.vue?./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("// style-loader: Adds some css to the DOM by adding a <style> tag\n\n// load the styles\nvar content = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css */ \"./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/stock-chart/live-candlestick-chart/App.vue?vue&type=style&index=0&id=269aa8be&scoped=true&lang=css\");\nif(content.__esModule) content = content.default;\nif(typeof content === 'string') content = [[module.id, content, '']];\nif(content.locals) module.exports = content.locals;\n// add the styles to the DOM\nvar add = (__webpack_require__(/*! !../../../node_modules/vue-style-loader/lib/addStylesClient.js */ \"./node_modules/vue-style-loader/lib/addStylesClient.js\")[\"default\"])\nvar update = add(\"0560652e\", content, false, {});\n// Hot Module Replacement\nif(false) {}\n\n//# sourceURL=webpack://ej2-charts-vue-samples/./Samples/stock-chart/live-candlestick-chart/App.vue?./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"stock-chart/live-candlestick-chart/main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkej2_charts_vue_samples"] = self["webpackChunkej2_charts_vue_samples"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/stock-chart/live-candlestick-chart/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;