
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StepLineChartDemo.xaml
    /// </summary>
    public partial class VerticalStepLine : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="VerticalStepLine"/> class.
        /// </summary>
        public VerticalStepLine()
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
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?end=2010&locations=AT-CA&start=2000&view=chart") { UseShellExecute = true });
        }
    } 
}
