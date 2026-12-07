
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class CustomizedScatter : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="CustomizedScatter"/> class.
        /// </summary>
        public CustomizedScatter()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            scatterchart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
    
}
