using System.ComponentModel.DataAnnotations;

namespace PetLover.Api.Models
{
    public class ProductDto
    {
        [Required, StringLength(100)]
        public string Title { get; set; } = string.Empty;

        [Required, StringLength(100)]
        public string Brand { get; set; } = string.Empty;
    }
}
