
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FunnelChartDemo.xaml
    /// </summary>
    public partial class FunnelChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FunnelChartDemo"/> class.
        /// </summary>
        public FunnelChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            FunnelChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
