using Microsoft.AspNetCore.Mvc;
using VetBooking.api.Services;

namespace VetBooking.api.Controllers;


[ApiController]
[Route("api/[controller]")]
public class DashboardController(IDashboardService service) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetDashboardData(TimeOnly endTime, TimeOnly startTime, CancellationToken ct)
    {
        var data = await service.GetDashboardDataAsync(endTime, startTime, ct);

        if (data is null)
        {
            NotFound("Not found.");
        }

        return Ok(data);
    }
}


