
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for FastBarChartDemo.xaml
    /// </summary>
    public partial class FastBarChartDemo : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FastBarChartDemo"/> class.
        /// </summary>
        public FastBarChartDemo()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            FastBar.Dispose();
            grid.Children.Clear();
            base.Dispose(disposing);
        }

        private void DateTimeAxis_LabelCreated(object sender, LabelCreatedEventArgs e)
        {
            DateTimeAxisLabel dateTimeLabel = e.AxisLabel as DateTimeAxisLabel;
            bool isTransition = dateTimeLabel.IsTransition;
            switch (dateTimeLabel.IntervalType)
            {
                case DateTimeIntervalType.Days:
                    {
                        if (isTransition)
                            e.AxisLabel.LabelContent = dateTimeLabel.Position.FromOADate().ToString("MMM-dd");
                        else
                            e.AxisLabel.LabelContent = dateTimeLabel.Position.FromOADate().ToString("dd");
                    }
                    break;

                case DateTimeIntervalType.Hours:
                    {
                        if (isTransition)
                            e.AxisLabel.LabelContent =
                            dateTimeLabel.Position.FromOADate().ToString("dd.HH:mm");

                        else
                            e.AxisLabel.LabelContent =
                            dateTimeLabel.Position.FromOADate().ToString("HH");
                    }
                    break;
            }
        }
    } 
}
