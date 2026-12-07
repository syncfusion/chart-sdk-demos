
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FastHiloOpenCloseChartDemo.xaml
    /// </summary>
    public partial class FastHiloOpenCloseChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FastHiloOpenCloseChartDemo"/> class.
        /// </summary>
        public FastHiloOpenCloseChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            FastHiloOpenClose.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
