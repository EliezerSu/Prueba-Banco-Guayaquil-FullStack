using System.ComponentModel.DataAnnotations;

namespace Inventory.Api.Dtos;

public class ProductRequest
{
    [Required, StringLength(100)]
    public string Name { get; set; } = string.Empty;

    [StringLength(500)]
    public string Description { get; set; } = string.Empty;
}

public class BatchRequest
{
    [Required, StringLength(50)]
    public string LotNumber { get; set; } = string.Empty;

    [Required]
    public DateOnly? EntryDate { get; set; }

    [Range(0.01, 999999999)]
    public decimal Price { get; set; }

    [Range(0, int.MaxValue)]
    public int Quantity { get; set; }
}

public class BatchResponse
{
    public int Id { get; set; }
    public string LotNumber { get; set; } = string.Empty;
    public DateOnly EntryDate { get; set; }
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}

public class ProductResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<BatchResponse> Batches { get; set; } = new();
}