
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for SplineAreaChartDemo.xaml
    /// </summary>
    public partial class SplineAreaChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SplineAreaChartDemo"/> class.
        /// </summary>
        public SplineAreaChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            SplineAreaChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?end=2018&locations=CN-IN&start=2010s") { UseShellExecute = true });
        }
    }
}
