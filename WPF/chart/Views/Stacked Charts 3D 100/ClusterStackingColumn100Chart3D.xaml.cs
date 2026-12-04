
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StackingBar100Chart.xaml
    /// </summary>
    public partial class ClusterStackingColumn100Chart3D : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ClusterStackingColumn100Chart3D"/> class.
        /// </summary>
        public ClusterStackingColumn100Chart3D()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.sfChart != null)
            {
                this.sfChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://ourworldindata.org/grapher/access-drinking-water-stacked?time=2018") { UseShellExecute = true });
        }
    }
}
