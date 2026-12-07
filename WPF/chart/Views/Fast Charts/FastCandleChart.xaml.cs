using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FastCandleChartDemo.xaml
    /// </summary>
    public partial class FastCandleChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FastCandleChartDemo"/> class.
        /// </summary>
        public FastCandleChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            FastCandleChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        } 
    }
}
