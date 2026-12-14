using Inventory.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace Inventory.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    // Cada DbSet es una tabla
    public DbSet<User> Users => Set<User>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<ProductBatch> ProductBatches => Set<ProductBatch>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Relación: un producto tiene muchos lotes
        modelBuilder.Entity<ProductBatch>()
            .HasOne<Product>()
            .WithMany()
            .HasForeignKey(b => b.ProductId);

        // Dinero: 18 dígitos, 2 decimales
        modelBuilder.Entity<ProductBatch>()
            .Property(b => b.Price)
            .HasPrecision(18, 2);

        // Un producto no puede repetir número de lote
        modelBuilder.Entity<ProductBatch>()
            .HasIndex(b => new { b.ProductId, b.LotNumber })
            .IsUnique();

        // No puede haber dos usuarios con el mismo nombre
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Username)
            .IsUnique();
    }
}