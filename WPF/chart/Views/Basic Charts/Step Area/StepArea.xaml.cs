
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StepAreaChartDemo.xaml
    /// </summary>
    public partial class StepAreaChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="StepAreaChartDemo"/> class.
        /// </summary>
        public StepAreaChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            StepAreaChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?end=2015&locations=CA-MX&start=2005&view=chart") { UseShellExecute = true });
        }
    } 
}
