

using System.Windows;
using syncfusion.demoscommon.wpf;
using System.Diagnostics;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for RangeColumnChartDemo.xaml
    /// </summary>
    public partial class RangeBar : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="RangeBar"/> class.
        /// </summary>
        public RangeBar()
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
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.holiday-weather.com/paris/averages/") { UseShellExecute = true });
        }
    } 
}
