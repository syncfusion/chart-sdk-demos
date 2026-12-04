
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for WaterfallChartDemo.xaml
    /// </summary>
    public partial class VerticalWaterfall : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="VerticalWaterfall"/> class.
        /// </summary>
        public VerticalWaterfall()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            Chart1.Dispose();
            Chart2.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
