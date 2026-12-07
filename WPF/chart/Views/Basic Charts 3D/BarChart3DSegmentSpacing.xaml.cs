
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class BarChart3DSegmentSpacing : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="BarChart3DSegmentSpacing"/> class.
        /// </summary>
        public BarChart3DSegmentSpacing()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.barChart != null)
            {
                this.barChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?end=2022&locations=BO-BR&start=2020&view=chart") { UseShellExecute = true });
        }
    }
}


