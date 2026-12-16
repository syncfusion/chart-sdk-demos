

using System.Windows;
using syncfusion.demoscommon.wpf;
using System.Diagnostics;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for LineChartDemo.xaml
    /// </summary>
    public partial class DefaultLine : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DefaultLine"/> class.
        /// </summary>
        public DefaultLine()
        {
            InitializeComponent();            
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            lineChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?end=2011&locations=NO-RO&name_desc=false&start=2005") { UseShellExecute = true });
        }
    }
}