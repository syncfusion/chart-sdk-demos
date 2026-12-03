"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.samplesList = void 0;
var config_1 = require("../barcode/config");
var config_2 = require("../chart/config");
var config_3 = require("../circular-gauge/config");
var config_4 = require("../arc-gauge/config");
var config_5 = require("../linear-gauge/config");
var config_6 = require("../maps/config");
var config_7 = require("../range-navigator/config");
var config_8 = require("../sparkline/config");
var config_9 = require("../smith-chart/config");
var config_10 = require("../treemap/config");
var config_11 = require("../heatmap-chart/config");
var config_12 = require("../stock-chart/config");
var config_13 = require("../bullet-chart/config");
var config_14 = require("../three-dimension-chart/config");
var config_15 = require("../three-dimension-circular-chart/config");
var config_16 = require("../ai-maps/config");
var config_17 = require("../sankey/config");
var config_18 = require("../dashboard-layout/config");
exports.samplesList = [
    {
        'name': 'Maps', 'category': 'Smart AI Solutions', 'order': '01', 'path': 'ai-maps', 'samples': config_16.AIMapsSampleOrder
    },
    {
        'name': 'Charts', 'category': 'Data Visualization', 'order': '01', 'path': 'chart', 'samples': config_2.ChartSampleOrder, 'ftName': 'chart', 'type': 'update'
    },
    {
        'name': '3D Chart', 'category': 'Data Visualization', 'order': '03', 'path': 'three-dimension-chart', 'samples': config_14.ThreeDimensionChartList,
    },
    {
        'name': '3D Circular Chart', 'category': 'Data Visualization', 'order': '03', 'path': 'three-dimension-circular-chart', 'samples': config_15.Circular3DOrderList,
    },
    {
        'name': 'Stock Chart', 'category': 'Data Visualization', 'order': '02', 'path': 'stock-chart', 'samples': config_12.StockChartSampleOrder, 'type': 'update'
    },
    {
        'name': 'Arc Gauge', 'category': 'Data Visualization', 'order': '04', 'path': 'arc-gauge', 'samples': config_4.ArcGaugeSampleOrder,
    },
    {
        'name': 'Circular Gauge', 'category': 'Data Visualization', 'order': '03', 'path': 'circular-gauge', 'samples': config_3.CircularGaugeSampleOrder, 'ftName': 'circulargauge'
    },
    {
        'name': 'HeatMap Chart', 'category': 'Data Visualization', 'order': '06', 'path': 'heatmap-chart', 'samples': config_11.HeatmapSampleOrder, 'ftName': 'heatmap-chart'
    },
    {
        'name': 'Linear Gauge', 'category': 'Data Visualization', 'order': '04', 'path': 'linear-gauge', 'samples': config_5.LinearGaugeSampleOrder, 'ftName': 'lineargauge'
    },
    {
        'name': 'Maps', 'category': 'Data Visualization', 'order': '07', 'path': 'maps', 'samples': config_6.MapSampleOrder, 'ftName': 'maps'
    },
    {
        'name': 'Range Selector', 'category': 'Data Visualization', 'order': '08', 'path': 'range-navigator', 'samples': config_7.RangeNavigatorSampleOrder, 'ftName': 'rangenavigator'
    },
    {
        'name': 'Smith Chart', 'category': 'Data Visualization', 'order': '09', 'path': 'smith-chart', 'samples': config_9.SmithChartOrder, 'ftName': 'smithchart'
    },
    {
        'name': 'Barcode', 'category': 'Data Visualization', 'order': '02', 'path': 'barcode', 'samples': config_1.BarcodeSampleOrder
    },
    {
        'name': 'Sparkline Charts', 'category': 'Data Visualization', 'order': '10', 'path': 'sparkline', 'samples': config_8.SparklineOrder, 'ftName': 'sparkline'
    },
    {
        'name': 'TreeMap', 'category': 'Data Visualization', 'order': '11', 'path': 'treemap', 'samples': config_10.TreemapOrder, 'ftName': 'treemap'
    },
    {
        'name': 'Bullet Chart', 'category': 'Data Visualization', 'order': '08', 'path': 'bullet-chart', 'samples': config_13.BulletChartSampleOrder,
    },
    {
        'name': 'Sankey', 'category': 'Data Visualization', 'order': '08', 'path': 'sankey', 'samples': config_17.SankeyOrder, 'ftName': 'sankey'
    },
    {
        'name': 'Dashboard Layout', 'category': 'Layout', 'path': 'dashboard-layout', 'samples': config_18.DashboardLayoutSampleOrder
    }
];
