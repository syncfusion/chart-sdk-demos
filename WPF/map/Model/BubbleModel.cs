
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace syncfusion.mapdemos.wpf
{
    public class BubbleModel
    {
        public BubbleModel(string country, double population, double percent)
        {
            Country = country;
            Population = population;
            Percent = percent;
        }

        public string Country
        {
            get;
            set;
        }

        public double Population
        {
            get;
            set;
        }

        public double Percent
        {
            get;
            set;
        }
    }
}
