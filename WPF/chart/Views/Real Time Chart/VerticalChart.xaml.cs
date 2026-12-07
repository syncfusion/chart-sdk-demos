
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for VerticalChartDemo.xaml
    /// </summary>
    public partial class VerticalChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="VerticalChartDemo"/> class.
        /// </summary>
        public VerticalChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            chart.Dispose();
            viewModel.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
