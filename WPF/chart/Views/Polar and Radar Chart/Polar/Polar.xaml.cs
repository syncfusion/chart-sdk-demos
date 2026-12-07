
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class Polar : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="Polar"/> class.
        /// </summary>
        public Polar()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            polarChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }    
}
