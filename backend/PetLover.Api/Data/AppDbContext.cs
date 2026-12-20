using Microsoft.EntityFrameworkCore;
using PetLover.Api.Entities;

namespace PetLover.Api.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        public DbSet<Product> Products { get; set; }
    }
}
