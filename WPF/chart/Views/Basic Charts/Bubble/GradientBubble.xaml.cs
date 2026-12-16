
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for BubbleChartDemo.xaml
    /// </summary>
    public partial class GradientBubble : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="GradientBubble"/> class.
        /// </summary>
        public GradientBubble()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (BubbleChart != null)
            {
                BubbleChart.Dispose();
                BubbleChart = null;
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }
        private void LabelCreated(object sender, LabelCreatedEventArgs e)
        {
            double position = e.AxisLabel.Position;
            if (position > 0 && position <= 10000)
            {
                string text = (position / 1000).ToString();
                e.AxisLabel.LabelContent = $"{text}B";
            }
            else
            {
                e.AxisLabel.LabelContent = $"{position}B";
            }
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.kaggle.com/datasets/thedevastator/movies-performance-and-feature-statistics") { UseShellExecute = true });
        }
    }
}
