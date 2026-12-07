
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FastLineChartDemo.xaml
    /// </summary>
    public partial class FastLineChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FastLineChartDemo"/> class.
        /// </summary>
        public FastLineChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            FastLine.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
