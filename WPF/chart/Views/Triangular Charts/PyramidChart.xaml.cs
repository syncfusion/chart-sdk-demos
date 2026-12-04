
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for PyramidChartDemo.xaml
    /// </summary>
    public partial class PyramidChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="PyramidChartDemo"/> class.
        /// </summary>
        public PyramidChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            PyramidChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
