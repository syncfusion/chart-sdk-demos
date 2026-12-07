
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for BarChartDemo.xaml
    /// </summary>
    public partial class BarRoundedEdge : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="BarRoundedEdge"/> class.
        /// </summary>
        public BarRoundedEdge()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            BarChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }    
}
