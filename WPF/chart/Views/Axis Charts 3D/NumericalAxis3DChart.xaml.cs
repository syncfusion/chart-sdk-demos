
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Diagnostics;
using System.Windows;


namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class NumericalAxis3DChart : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="NumericalAxis3DChart"/> class.
        /// </summary>
        public NumericalAxis3DChart()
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
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://www.google.com/search?q=india+vs+australia+odi+result+2020&rlz=1C1GCEU_enIN1078IN1078&oq=india+vs+australia+odi+result+2020&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIICAEQABgWGB4yCAgCEAAYFhgeMggIAxAAGBYYHjIICAQQABgWGB7SAQgyOTk2ajBqOagCALACAA&sourceid=chrome&ie=UTF-8") 
            { UseShellExecute = true });
        }
    }
}
