
using System;

using syncfusion.demoscommon.wpf;

namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents an editable chart data point with X, Y, and scatter values.</summary>
    public class ChartDataEditingModel : NotificationObject
    {
        /// <summary>Gets or sets the X value (date) of the data point.</summary>
        public DateTime XValue
        {
            get { return xValue; }
            set
            {
                if (value != xValue)
                {
                    xValue = value;
                    RaisePropertyChanged(nameof(this.XValue));
                }
            }
        }

        /// <summary>Gets or sets the Y value of the data point.</summary>
        public double YValue
        {
            get { return yValue; }
            set
            {
                if (value != yValue)
                {
                    yValue = value;
                    RaisePropertyChanged(nameof(this.YValue));
                }
            }
        }

        /// <summary>Gets or sets the scatter value associated with the data point.</summary>
        public double Scatter
        {
            get { return scatter; }
            set
            {
                if (value != scatter)
                {
                    scatter = value;
                    RaisePropertyChanged(nameof(this.Scatter));
                }
            }
        }

        private DateTime xValue;

        private double yValue;
        
        private double scatter;
    }
}
