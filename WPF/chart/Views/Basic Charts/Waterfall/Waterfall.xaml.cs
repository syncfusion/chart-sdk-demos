
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for WaterfallChartDemo.xaml
    /// </summary>
    public partial class WaterfallChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="WaterfallChartDemo"/> class.
        /// </summary>
        public WaterfallChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            WaterfallChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
