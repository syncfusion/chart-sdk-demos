
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    public partial class SemiDoughnut : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SemiDoughnut"/> class.
        /// </summary>
        public SemiDoughnut()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            DoughnutChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
