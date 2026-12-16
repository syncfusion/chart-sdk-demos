

using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for LogAxisDemo.xaml
    /// </summary>
    public partial class LogAxisDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="LogAxisDemo"/> class.
        /// </summary>
        public LogAxisDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            LogarithmicChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}