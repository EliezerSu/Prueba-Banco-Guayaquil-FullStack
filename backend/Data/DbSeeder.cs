using Inventory.Api.Entities;
using Microsoft.AspNetCore.Identity;

namespace Inventory.Api.Data;

public static class DbSeeder
{
    public static void Seed(AppDbContext db, string password)
    {
        // Si ya hay un usuario, no hace nada
        if (db.Users.Any()) return;

        var user = new User { Username = "admin" };
        user.PasswordHash = new PasswordHasher<User>().HashPassword(user, password);

        db.Users.Add(user);
        db.SaveChanges();
    }
}