
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for DoughnutSeriesDemo3D.xaml
    /// </summary>
    public partial class SemiDoughnutSeries3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SemiDoughnutSeries3D"/> class.
        /// </summary>
        public SemiDoughnutSeries3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.doughnutChart != null)
            {
                this.doughnutChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://downloads.usda.library.cornell.edu/usda-esmis/files/zs25x844t/1j92hq475/wm1195416/grain.pdf") { UseShellExecute = true });
        }
    }
}
