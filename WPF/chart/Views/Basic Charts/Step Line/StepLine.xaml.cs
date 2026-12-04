
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StepLineChartDemo.xaml
    /// </summary>
    public partial class StepLineChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="StepLineChartDemo"/> class.
        /// </summary>
        public StepLineChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            SteplineChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://data.worldbank.org/indicator/EG.ELC.FOSL.ZS?end=2010&locations=CA-FR&start=2000") { UseShellExecute = true });
        }
    } 
}
