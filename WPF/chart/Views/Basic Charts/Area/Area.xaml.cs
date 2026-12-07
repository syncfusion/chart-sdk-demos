
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for AreaChartDemo.xaml
    /// </summary>
    public partial class AreaChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="AreaChartDemo"/> class.
        /// </summary>
        public AreaChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            AreaChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
