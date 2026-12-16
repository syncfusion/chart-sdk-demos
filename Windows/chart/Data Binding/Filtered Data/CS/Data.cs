using System;

namespace Syncfusion.Windows.Forms.Chart.Samples
{
	/// <summary>
	/// Summary description for Data.
	/// </summary>
	public class Data
	{
		public Data(double x,double y)
		{
			this.x = x;
			this.y = y;
		}

		private double x;
		private double y = 0;

		public double X
		{
			get
			{
				return this.x;
			}
		}

		public double Y
		{
			get
			{
				return this.y;
			}
		}
	}
}
