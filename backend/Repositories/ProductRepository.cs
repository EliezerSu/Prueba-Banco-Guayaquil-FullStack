using Inventory.Api.Data;
using Inventory.Api.Dtos;
using Inventory.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace Inventory.Api.Repositories;

public interface IProductRepository
{
    Task<List<ProductResponse>> GetAllAsync(int page, int pageSize);
    Task<ProductResponse?> GetByIdAsync(int id);
    Task<Product?> FindAsync(int id);
    Task<ProductBatch?> FindBatchAsync(int productId, int batchId);
    Task<bool> LotExistsAsync(int productId, string lotNumber, int? excludeBatchId = null);
    void Add(Product product);
    void Add(ProductBatch batch);
    void Remove(Product product);
    void Remove(ProductBatch batch);
    Task SaveAsync();
}

public class ProductRepository : IProductRepository
{
    private readonly AppDbContext _db;

    public ProductRepository(AppDbContext db) => _db = db;

    public Task<List<ProductResponse>> GetAllAsync(int page, int pageSize) =>
        Query(_db.Products.OrderBy(p => p.Id).Skip((page - 1) * pageSize).Take(pageSize))
            .ToListAsync();

    public Task<ProductResponse?> GetByIdAsync(int id) =>
        Query(_db.Products.Where(p => p.Id == id)).FirstOrDefaultAsync();

    // Convierte productos en respuestas, con sus lotes, en una sola consulta
    private IQueryable<ProductResponse> Query(IQueryable<Product> products) =>
        products.AsNoTracking().Select(p => new ProductResponse
        {
            Id = p.Id,
            Name = p.Name,
            Description = p.Description,
            Batches = _db.ProductBatches
                .Where(b => b.ProductId == p.Id)
                .OrderBy(b => b.EntryDate)
                .Select(b => new BatchResponse
                {
                    Id = b.Id,
                    LotNumber = b.LotNumber,
                    EntryDate = b.EntryDate,
                    Price = b.Price,
                    Quantity = b.Quantity
                })
                .ToList()
        });

    public Task<Product?> FindAsync(int id) =>
        _db.Products.FirstOrDefaultAsync(p => p.Id == id);

    public Task<ProductBatch?> FindBatchAsync(int productId, int batchId) =>
        _db.ProductBatches.FirstOrDefaultAsync(b => b.Id == batchId && b.ProductId == productId);

    public Task<bool> LotExistsAsync(int productId, string lotNumber, int? excludeBatchId = null) =>
        _db.ProductBatches.AnyAsync(b =>
            b.ProductId == productId && b.LotNumber == lotNumber && b.Id != excludeBatchId);

    public void Add(Product product) => _db.Products.Add(product);
    public void Add(ProductBatch batch) => _db.ProductBatches.Add(batch);
    public void Remove(Product product) => _db.Products.Remove(product);
    public void Remove(ProductBatch batch) => _db.ProductBatches.Remove(batch);
    public Task SaveAsync() => _db.SaveChangesAsync();
}