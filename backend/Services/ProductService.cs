using Inventory.Api.Dtos;
using Inventory.Api.Entities;
using Inventory.Api.Exceptions;
using Inventory.Api.Repositories;

namespace Inventory.Api.Services;

public interface IProductService
{
    Task<List<ProductResponse>> GetAllAsync(int page, int pageSize);
    Task<ProductResponse> GetByIdAsync(int id);
    Task<ProductResponse> CreateAsync(ProductRequest request);
    Task UpdateAsync(int id, ProductRequest request);
    Task DeleteAsync(int id);
    Task<BatchResponse> AddBatchAsync(int productId, BatchRequest request);
    Task UpdateBatchAsync(int productId, int batchId, BatchRequest request);
    Task DeleteBatchAsync(int productId, int batchId);
}

public class ProductService : IProductService
{
    private readonly IProductRepository _repo;

    public ProductService(IProductRepository repo) => _repo = repo;

    public Task<List<ProductResponse>> GetAllAsync(int page, int pageSize) =>
        _repo.GetAllAsync(Math.Max(page, 1), Math.Clamp(pageSize, 1, 50));

    public async Task<ProductResponse> GetByIdAsync(int id) =>
        await _repo.GetByIdAsync(id) ?? throw new NotFoundException("El producto no existe");

    public async Task<ProductResponse> CreateAsync(ProductRequest request)
    {
        var product = new Product { Name = request.Name, Description = request.Description };
        _repo.Add(product);
        await _repo.SaveAsync();
        return new ProductResponse { Id = product.Id, Name = product.Name, Description = product.Description };
    }

    public async Task UpdateAsync(int id, ProductRequest request)
    {
        var product = await FindProductAsync(id);
        product.Name = request.Name;
        product.Description = request.Description;
        await _repo.SaveAsync();
    }

    public async Task DeleteAsync(int id)
    {
        _repo.Remove(await FindProductAsync(id));
        await _repo.SaveAsync();
    }

    public async Task<BatchResponse> AddBatchAsync(int productId, BatchRequest request)
    {
        await FindProductAsync(productId);
        await EnsureLotIsFreeAsync(productId, request.LotNumber);

        var batch = new ProductBatch { ProductId = productId };
        Copy(request, batch);
        _repo.Add(batch);
        await _repo.SaveAsync();

        return new BatchResponse
        {
            Id = batch.Id, LotNumber = batch.LotNumber, EntryDate = batch.EntryDate,
            Price = batch.Price, Quantity = batch.Quantity
        };
    }

    public async Task UpdateBatchAsync(int productId, int batchId, BatchRequest request)
    {
        var batch = await FindBatchAsync(productId, batchId);
        await EnsureLotIsFreeAsync(productId, request.LotNumber, batchId);
        Copy(request, batch);
        await _repo.SaveAsync();
    }

    public async Task DeleteBatchAsync(int productId, int batchId)
    {
        _repo.Remove(await FindBatchAsync(productId, batchId));
        await _repo.SaveAsync();
    }

    // Métodos de apoyo
    private async Task<Product> FindProductAsync(int id) =>
        await _repo.FindAsync(id) ?? throw new NotFoundException("El producto no existe");

    private async Task<ProductBatch> FindBatchAsync(int productId, int batchId) =>
        await _repo.FindBatchAsync(productId, batchId) ?? throw new NotFoundException("El lote no existe");

    private async Task EnsureLotIsFreeAsync(int productId, string lotNumber, int? excludeBatchId = null)
    {
        if (await _repo.LotExistsAsync(productId, lotNumber, excludeBatchId))
            throw new ConflictException("Ese número de lote ya existe para este producto");
    }

    private static void Copy(BatchRequest request, ProductBatch batch)
    {
        batch.LotNumber = request.LotNumber;
        batch.EntryDate = request.EntryDate!.Value;
        batch.Price = request.Price;
        batch.Quantity = request.Quantity;
    }
}