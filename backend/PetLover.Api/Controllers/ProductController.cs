using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PetLover.Api.Data;
using PetLover.Api.Entities;
using Microsoft.EntityFrameworkCore;
using PetLover.Api.Models;
using System.Xml;
using System.Reflection;
using Microsoft.AspNetCore.Authorization;

namespace PetLover.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController(AppDbContext db) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<List<Product>>> GetAll()
        {
            var products = await db.Products
                .AsNoTracking()
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
            return Ok(products);
        }

        [HttpGet("{id:long}")]
        public async Task<ActionResult<Product>> GetById(long id)
        {
            var product = await db.Products.FindAsync(id);
            if (product is null) return NotFound();
            return Ok(product);
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<Product>> Create(ProductDto dto)
        {
            var product = new Product
            {
                Title = dto.Title,
                Brand = dto.Brand
            };
            db.Add(product);
            await db.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
        }

        [Authorize]
        [HttpPut("{id:long}")]
        public async Task<IActionResult> Update(long id, ProductDto dto)
        {
            var product = await db.Products.FindAsync(id);
            if (product is null) return NotFound();

            product.Title = dto.Title;
            product.Brand = dto.Brand;
            product.UpdatedAt = DateTime.UtcNow;

            await db.SaveChangesAsync();
            return NoContent();
        }

        [Authorize]
        [HttpDelete("{id:long}")]
        public async Task<IActionResult> Delete(long id)
        {
            var product = await db.Products.FindAsync(id);
            if (product is null) return NotFound();

            db.Products.Remove(product);
            await db.SaveChangesAsync();
            return NoContent();
        }
    }
}
