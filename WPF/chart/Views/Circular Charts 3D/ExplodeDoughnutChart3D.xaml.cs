
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for DoughnutChart3D.xaml
    /// </summary>
    public partial class ExplodeDoughnutChart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ExplodeDoughnutChart3D"/> class.
        /// </summary>
        public ExplodeDoughnutChart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.DoughnutChart != null)
            {
                this.DoughnutChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://en.wikipedia.org/wiki/Continent#Area_and_population") { UseShellExecute = true });
        }
    }
}
