
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StackingColumnChart3D.xaml
    /// </summary>
    public partial class ClusterStackingBar3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ClusterStackingBar3D"/> class.
        /// </summary>
        public ClusterStackingBar3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.columnChart != null)
            {
                this.columnChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://yearbook.enerdata.net/total-energy/world-energy-production.html") { UseShellExecute = true });
        }
    }
}
