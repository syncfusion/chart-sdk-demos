using System.Windows.Controls;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for ChartView.xaml
    /// </summary>
    public partial class ChartView : UserControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ChartView"/> class.
        /// </summary>
        public ChartView()
        {
            InitializeComponent();
        }

        internal void Dispose()
        {
            if(ExportDemoChart != null)
            {
                ExportDemoChart.Dispose();
                ExportDemoChart = null;
            }

            grid.Children.Clear();
        }
    }
}
