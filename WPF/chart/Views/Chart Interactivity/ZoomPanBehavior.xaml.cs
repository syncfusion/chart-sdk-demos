
using syncfusion.demoscommon.wpf;
using Syncfusion.UI.Xaml.Charts;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>
    /// Interaction logic for ZoomPanBehavior.xaml
    /// </summary>
    public partial class ZoomPanBehavior : DemoControl
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ZoomPanBehavior"/> class.
        /// </summary>
        public ZoomPanBehavior()
        {
            InitializeComponent();
        }

        /// <inheritdoc/>
        protected override void Dispose(bool disposing)
        {
            ZoomBehaviorChart.Dispose();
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
