
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class LineSeriesChart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="LineSeriesChart3D"/> class.
        /// </summary>
        public LineSeriesChart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.lineChart != null)
            {
                this.lineChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://data.worldbank.org/indicator/SP.POP.GROW?end=2020&locations=NL-SE&start=2004") { UseShellExecute = true });
        }
    }
}
