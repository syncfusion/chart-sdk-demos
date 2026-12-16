
namespace syncfusion.chartdemos.wpf
{
    /// <summary>Represents a category/value pair used for serialization demos.</summary>
    public class CategoryDataModel
    {
        /// <summary>Gets or sets the category name.</summary>
        public string Category { get; set; }

        /// <summary>Gets or sets the numeric value for the category.</summary>
        public double Value { get; set; }

        /// <summary>
        /// Initializes a new instance of the <see cref="CategoryDataModel"/> class.
        /// </summary>
        public CategoryDataModel(string category, double value)
        {
            Category = category; Value = value;
        }
        
    }
}
