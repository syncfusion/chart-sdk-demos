
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class TrackBall : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="TrackBall"/> class.
        /// </summary>
        public TrackBall()
        {
            InitializeComponent();
            
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            TrackballChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
