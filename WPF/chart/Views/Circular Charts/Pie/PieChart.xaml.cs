
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class PieChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="PieChartDemo"/> class.
        /// </summary>
        public PieChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            pieChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
