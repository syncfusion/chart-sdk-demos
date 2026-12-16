

using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for LineChartDemo.xaml
    /// </summary>
    public partial class DashedLineChart : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DashedLineChart"/> class.
        /// </summary>
        public DashedLineChart()
        {
            InitializeComponent();            
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            lineChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}