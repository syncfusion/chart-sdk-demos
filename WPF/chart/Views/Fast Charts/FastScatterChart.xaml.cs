
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FastScatterChartDemo.xaml
    /// </summary>
    public partial class FastScatterChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FastScatterChartDemo"/> class.
        /// </summary>
        public FastScatterChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            FastScatter.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
