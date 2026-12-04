
using syncfusion.demoscommon.wpf;
using System.Diagnostics;
using System.Windows;


namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for AreaSeriesChart3DDemo.xaml
    /// </summary>
    public partial class Column3DSegmentSpacing : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="Column3DSegmentSpacing"/> class.
        /// </summary>
        public Column3DSegmentSpacing()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            if (this.columnChart != null)
            {
                this.columnChart.Dispose();
            }

            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://data.worldbank.org/indicator/MS.MIL.XPND.GD.ZS?end=2020&locations=TG-SD&start=2016&view=chart") { UseShellExecute = true });
        }
    }
}
