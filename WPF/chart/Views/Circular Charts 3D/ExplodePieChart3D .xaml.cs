
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for PieChart3D.xaml
    /// </summary>
    public partial class ExplodePieChart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ExplodePieChart3D"/> class.
        /// </summary>
        public ExplodePieChart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.PieChart != null)
            {
                this.PieChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://euratom-supply.ec.europa.eu/activities/market-observatory_en") { UseShellExecute = true });
        }
    }
}
