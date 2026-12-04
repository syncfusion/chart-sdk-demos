
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class DefaultColumn : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DefaultColumn"/> class.
        /// </summary>
        public DefaultColumn()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            columnChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
