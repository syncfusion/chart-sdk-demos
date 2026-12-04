
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for BarChartDemo.xaml
    /// </summary>
    public partial class BarWidthCustomization : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="BarWidthCustomization"/> class.
        /// </summary>
        public BarWidthCustomization()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            BarChart.Dispose();
            grid.Children.Clear();  
            base.Dispose(disposing);
        }
    }    
}
