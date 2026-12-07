
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for HiLoChartDemo.xaml
    /// </summary>
    public partial class HiLoChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="HiLoChartDemo"/> class.
        /// </summary>
        public HiLoChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            financialChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }    
}
