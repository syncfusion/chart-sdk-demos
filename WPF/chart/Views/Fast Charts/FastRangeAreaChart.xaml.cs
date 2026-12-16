

using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FastRangeAreaChartDemo.xaml
    /// </summary>
    public partial class FastRangeAreaChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FastRangeAreaChartDemo"/> class.
        /// </summary>
        public FastRangeAreaChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (FastRangeAreaChart != null)
            {
                FastRangeAreaChart.Series.Clear();
                FastRangeAreaChart.Dispose();
                FastRangeAreaChart = null;
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }  
}
