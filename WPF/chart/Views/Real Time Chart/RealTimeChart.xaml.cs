
using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    public partial class RealTimeChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="RealTimeChartDemo"/> class.
        /// </summary>
        public RealTimeChartDemo()
        {
            InitializeComponent();
            (this.Chart.DataContext as RealTimeChartViewModel).SuspendSeriesAction = Chart.SuspendSeriesNotification;
            (this.Chart.DataContext as RealTimeChartViewModel).ResumeSeriesAction = Chart.ResumeSeriesNotification;
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if(DataContext != null)
            {
                RealTimeChartViewModel viewModel = DataContext as RealTimeChartViewModel;
                viewModel.Dispose();
                DataContext = null;
            }

            Chart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    }
}