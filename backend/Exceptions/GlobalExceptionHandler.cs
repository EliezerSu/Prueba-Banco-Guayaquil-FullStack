using Microsoft.AspNetCore.Diagnostics;

namespace Inventory.Api.Exceptions;

public class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    public GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) => _logger = logger;

    public async ValueTask<bool> TryHandleAsync(HttpContext context, Exception exception, CancellationToken token)
    {
        // 1. Según el tipo de error, elige código y mensaje
        var (status, message) = exception switch
        {
            NotFoundException => (StatusCodes.Status404NotFound, exception.Message),
            ConflictException => (StatusCodes.Status409Conflict, exception.Message),
            _ => (StatusCodes.Status500InternalServerError, "Ocurrió un error inesperado")
        };

        // 2. Lo registra en el log
        if (status == StatusCodes.Status500InternalServerError)
            _logger.LogError(exception, "Error no controlado");
        else
            _logger.LogWarning("{Message}", message);

        // 3. Responde al cliente
        context.Response.StatusCode = status;
        await context.Response.WriteAsJsonAsync(new { message }, token);
        return true; // "ya me encargué del error"
    }
}