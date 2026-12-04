
using syncfusion.demoscommon.wpf;
using System;
using System.Windows;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for LabelsIntersectionDemo.xaml
    /// </summary>
    public partial class LabelsIntersectionDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="LabelsIntersectionDemo"/> class.
        /// </summary>
        public LabelsIntersectionDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            AxisChart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            Uri uri = new Uri("https://en.wikipedia.org/wiki/List_of_footballers_with_500_or_more_goals");
            System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo(uri.AbsoluteUri));
        }
    } 
}
