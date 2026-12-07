
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class DefaultScatter : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DefaultScatter"/> class.
        /// </summary>
        public DefaultScatter()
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
