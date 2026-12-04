
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class CustomizedSpline : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="CustomizedSpline"/> class.
        /// </summary>
        public CustomizedSpline()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            SplineChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
