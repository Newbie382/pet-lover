using System.ComponentModel.DataAnnotations;

namespace PetLover.Api.Models
{
    public class AuthDto
    {
        [Required, StringLength(50, MinimumLength = 3)]
        public string Username { get; set; } = string.Empty;

        [Required, StringLength(100, MinimumLength = 6)]
        public string Password { get; set; } = string.Empty;
    }

    public record LoginResponse(string Token, string Username);
}
