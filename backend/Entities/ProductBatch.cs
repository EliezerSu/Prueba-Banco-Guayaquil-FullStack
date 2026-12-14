namespace Inventory.Api.Entities;

public class ProductBatch
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string LotNumber { get; set; } = string.Empty;
    public DateOnly EntryDate { get; set; }
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}
