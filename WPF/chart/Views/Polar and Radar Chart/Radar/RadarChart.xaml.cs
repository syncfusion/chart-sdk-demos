
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for RadarChartDemo.xaml
    /// </summary>
    public partial class RadarChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="RadarChartDemo"/> class.
        /// </summary>
        public RadarChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            RadarChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
