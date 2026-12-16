

using System.Windows;
using syncfusion.demoscommon.wpf;
using System.Diagnostics;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for RangeColumnChartDemo.xaml
    /// </summary>
    public partial class RangeColumnChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="RangeColumnChartDemo"/> class.
        /// </summary>
        public RangeColumnChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            RangeColumnChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.holiday-weather.com/rome/averages/") { UseShellExecute = true });
        }
    } 
}
