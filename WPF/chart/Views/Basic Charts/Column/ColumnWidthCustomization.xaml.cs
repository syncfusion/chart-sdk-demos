
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;
using System.Collections.Generic;
using System.Diagnostics;
using System.Windows;
using System.Windows.Media;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class ColumnWidthCustomization : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ColumnWidthCustomization"/> class.
        /// </summary>
        public ColumnWidthCustomization()
        {
            InitializeComponent();
            var colorModel = new ChartColorModel();
            var customBrushes = new List<Brush>();
            customBrushes.Add(new SolidColorBrush(Color.FromArgb(0xFF, 0xFE, 0xBE, 0x19)));
            customBrushes.Add(new SolidColorBrush(Color.FromArgb(0xFF, 0xAC, 0xAC, 0xAC))); 
            customBrushes.Add(new SolidColorBrush(Color.FromArgb(0xFF, 0xAA, 0x68, 0x43))); 

            colorModel.CustomBrushes = customBrushes;
            columnChart.ColorModel = colorModel;
            columnChart.Palette = ChartColorPalette.Custom;
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            columnChart.Dispose();
            grid.Children.Clear(); 
            base.Dispose(disposing);
        }

        private void Hyperlink_Click(object sender, RoutedEventArgs e)
        {
            System.Diagnostics.Process.Start(new ProcessStartInfo("https://olympics.com/en/olympic-games/beijing-2022/medals") { UseShellExecute = true });
        }
    }
}
