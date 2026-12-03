namespace BlazorDemos
{
    internal partial class SampleConfig
    {
        internal SampleConfig()
        {
#if SERVER
#endif
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Charts",
                Category = "Data Visualization",
                Directory = "Charts",
                Type = SampleType.Updated,
                Samples = Chart,
                ControllerName = "Chart",
                DemoPath = "chart/overview"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "3D Chart",
                Category = "Data Visualization",
                Directory = "Charts",
                Type = SampleType.None,
                Samples = Chart3D,
                ControllerName = "Chart3D",
                DemoPath = "chart-3d/column"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Sunburst Chart",
                Category = "Data Visualization",
                Directory = "Charts",
                Type = SampleType.Preview,
                Samples = SunburstChart,
                ControllerName = "SunburstChart",
                DemoPath = "sunburst-chart/default-functionalities",
                IsPreview = true
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Stock Chart",
                Category = "Data Visualization",
                Directory = "Charts",
                Type = SampleType.None,
                Samples = StockChart,
                ControllerName = "StockChart",
                DemoPath = "stock-chart/stock-chart"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Circular Gauge",
                Category = "Data Visualization",
                Directory = "CircularGauge",
                Type = SampleType.None,
                Samples = CircularGauge,
                ControllerName = "CircularGauge",
                DemoPath = "circular-gauge/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Linear Gauge",
                Category = "Data Visualization",
                Directory = "LinearGauge/LinearGauge",
                Type = SampleType.None,
                Samples = LinearGauge,
                ControllerName = "LinearGauge",
                DemoPath = "linear-gauge/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "HeatMap Chart",
                Category = "Data Visualization",
                Directory = "HeatMapChart/HeatMapChart",
                Samples = HeatMapChart,
                ControllerName = "HeatMapChart",
                Type = SampleType.None,
                DemoPath = "heatmap-chart/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Range Selector",
                Category = "Data Visualization",
                Directory = "Charts",
                Type = SampleType.None,
                Samples = RangeNavigator,
                ControllerName = "RangeSelector",
                DemoPath = "range-selector/range-navigator"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Smith Chart",
                Category = "Data Visualization",
                Directory = "Charts/SmithChart",
                Type = SampleType.None,
                Samples = SmithChart,
                ControllerName = "SmithChart",
                DemoPath = "smith-chart/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Chart Wizard",
                Category = "Data Visualization",
                Directory = "Charts/ChartWizard",
                Type = SampleType.None,
                Samples = ChartWizard,
                ControllerName = "ChartWizard",
                DemoPath = "chart-wizard/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Sparkline Charts",
                Category = "Data Visualization",
                Directory = "Charts/Sparkline",
                Type = SampleType.None,
                Samples = SparklineCharts,
                ControllerName = "Sparkline",
                DemoPath = "sparkline/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Barcode Generator",
                Category = "Data Visualization",
				Type = SampleType.Updated,
				Directory = "Barcodes/Barcode",
                Samples = Barcode,
                ControllerName = "Barcodes",
                DemoPath = "barcodes/default-functionalities",
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "QR Code Generator",
                Category = "Data Visualization",
                Type = SampleType.Updated,
                Directory = "Barcodes/QRCodeGenerator",
                Samples = BarcodeQRCode,
                ControllerName = "Barcodes",
                DemoPath = "barcodes/qr-code"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Data Matrix Generator",
                Category = "Data Visualization",
                Type = SampleType.Updated,
                Directory = "Barcodes/DataMatrixGenerator",
                Samples = BarcodeDataMatrix,
                ControllerName = "Barcodes",
                DemoPath = "barcodes/data-matrix"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "DotCode Generator",
                Category = "Data Visualization",
                Directory = "Barcodes/DotCodeGenerator",
                Type = SampleType.New,
                Samples = BarcodeDotCode,
                ControllerName = "Barcodes",
                DemoPath = "barcodes/dot-code"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Sankey",
                Category = "Data Visualization",
                Directory = "Charts/Sankey",
                Type = SampleType.None,
                Samples = Sankey,
                ControllerName = "Sankey",
                DemoPath = "sankey/default"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Bullet Chart",
                Category = "Data Visualization",
                Directory = "Charts",
                Type = SampleType.None,
                Samples = BulletChart,
                ControllerName = "BulletChart",
                DemoPath = "bullet-chart/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Arc Gauge",
                Category = "Data Visualization",
                Directory = "ArcGauge",
                Samples = ArcGauge,
                ControllerName = "ArcGauge",
                DemoPath = "arc-gauge/default"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Maps",
                Category = "Diagrams and Maps",
                Directory = "Maps/Maps",
                Samples = Maps,
                ControllerName = "Maps",
                DemoPath = "maps/default-functionalities",
#if SERVER
#else
                Type = SampleType.None
#endif
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "TreeMap",
                Category = "Diagrams and Maps",
                Directory = "TreeMap/TreeMap",
                Type = SampleType.None,
                Samples = TreeMap,
                ControllerName = "TreeMap",
                DemoPath = "treemap/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Dashboard Layout",
                Category = "Layout",
                Directory = "Layouts/DashboardLayout",
                Type = SampleType.None,
                Samples = DashboardLayout,
                ControllerName = "DashboardLayout",
                DemoPath = "dashboard-layout/overview"
            });
#if SERVER
#endif
        }
    }
}

