
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FastHiloChartDemo.xaml
    /// </summary>
    public partial class FastHiloChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FastHiloChartDemo"/> class.
        /// </summary>
        public FastHiloChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            FastHilo.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
