

using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Windows.Data;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for DepthAxis.xaml
    /// </summary>
    public partial class DepthAxis : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DepthAxis"/> class.
        /// </summary>
        public DepthAxis()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (chart != null)
            {
                var existingSeriesCollection = chart.Series;

                BindingOperations.ClearBinding(chart, SfChart3D.SeriesProperty);

                chart.Series = existingSeriesCollection;

                chart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}
