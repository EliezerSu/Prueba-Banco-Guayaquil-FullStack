using Inventory.Api.Dtos;
using Inventory.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Inventory.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _auth;
    private readonly ITokenService _tokens;

    public AuthController(IAuthService auth, ITokenService tokens)
    {
        _auth = auth;
        _tokens = tokens;
    }

    /// <summary>Valida las credenciales y devuelve un token JWT.</summary>
    [HttpPost("login")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var user = await _auth.ValidateAsync(request.Username, request.Password);
        if (user is null)
            return Unauthorized(new { message = "Usuario o contraseña incorrectos" });

        return Ok(new { token = _tokens.Create(user) });
    }
}