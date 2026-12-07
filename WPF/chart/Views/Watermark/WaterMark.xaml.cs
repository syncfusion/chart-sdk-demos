
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for WaterMark.xaml
    /// </summary>
    public partial class WaterMark : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="WaterMark"/> class.
        /// </summary>
        public WaterMark()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            WatermarkChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
