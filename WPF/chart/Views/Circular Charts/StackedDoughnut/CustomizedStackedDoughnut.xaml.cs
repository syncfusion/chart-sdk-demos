
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Collections.Generic;
using System.Windows.Media;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for StackedDoughnutDemo.xaml
    /// </summary>
    public partial class CustomizedStackedDoughnut : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="CustomizedStackedDoughnut"/> class.
        /// </summary>
        public CustomizedStackedDoughnut()
        {
            InitializeComponent();
            var colorModel = new ChartColorModel();
            var customBrushes = new List<Brush>();
            customBrushes.Add(new SolidColorBrush(Color.FromArgb(0xFF, 0x47, 0xBA, 0x9F)));
            customBrushes.Add(new SolidColorBrush(Color.FromArgb(0xFF, 0xE5, 0x88, 0x70)));
            customBrushes.Add(new SolidColorBrush(Color.FromArgb(0xFF, 0x96, 0x86, 0xC9)));
            customBrushes.Add(new SolidColorBrush(Color.FromArgb(0xFF, 0xE5, 0x65, 0x90)));

            colorModel.CustomBrushes = customBrushes;
            doughnutSeries.ColorModel = colorModel;
            doughnutSeries.Palette = ChartColorPalette.Custom;
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            chart.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }
    } 
}
