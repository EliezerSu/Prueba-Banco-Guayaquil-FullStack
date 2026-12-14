using Inventory.Api.Data;
using Inventory.Api.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Inventory.Api.Services;

public interface IAuthService
{
    Task<User?> ValidateAsync(string username, string password);
}

public class AuthService : IAuthService
{
    private readonly AppDbContext _db;

    public AuthService(AppDbContext db) => _db = db;

    public async Task<User?> ValidateAsync(string username, string password)
    {
        var user = await _db.Users.AsNoTracking()
            .FirstOrDefaultAsync(u => u.Username == username);
        if (user is null) return null;

        var result = new PasswordHasher<User>()
            .VerifyHashedPassword(user, user.PasswordHash, password);

        return result == PasswordVerificationResult.Failed ? null : user;
    }
}