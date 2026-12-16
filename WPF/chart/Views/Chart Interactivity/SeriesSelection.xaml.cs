
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Windows.Controls;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for SelectionBehavior.xaml
    /// </summary>
    public partial class SeriesSelection : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SeriesSelection"/> class.
        /// </summary>
        public SeriesSelection()
        {
            InitializeComponent();                
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            seriesSelectionChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void selectionStyleCombo_SelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            if (selectionStyleCombo.SelectedItem is SelectionStyle selectionStyle)
            {
                if (selectionStyle == SelectionStyle.Single || selectionStyle == SelectionStyle.Multiple)
                {
                    ClearSelectedItems();
                }
            }
        }

        private void ClearSelectedItems()
        {
            foreach (var series in seriesSelectionChart.Series)
            {
                series.Opacity = 0.5;
            }
        }

        private void chart_SelectionChanged(object sender, Syncfusion.UI.Xaml.Charts.ChartSelectionChangedEventArgs e)
        {

            foreach (var series in seriesSelectionChart.Series)
            {
                series.Opacity = 0.4;
            }

            if (e.SelectedSeriesCollection.Count > 0)
            {
                foreach (var series in e.SelectedSeriesCollection)
                {
                    series.Opacity = 1;
                }
            }
        }
    }
}
