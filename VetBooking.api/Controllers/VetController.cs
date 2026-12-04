using Microsoft.AspNetCore.Mvc;
using VetBooking.api.Dtos;
using VetBooking.api.Services;

namespace VetBooking.api.Controllers;

[ApiController]
[Route("api/[controller]")]

public class VetController(IVetService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<VetResponse>>> GetAllVets(CancellationToken ct)
    {
        var vets = await service.GetAllAsync(ct);

        if (vets is null || vets.Count is 0)
        {
            return NotFound("No Vets found.");
        }

        return Ok(vets);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<VetResponse?>> GetById(int id, CancellationToken ct)
    {

         var vet = await service.GetByIdAsync(id, ct);

         if (vet is null)
         {
             return NotFound($"Vet with ID {id} not found.");
         }

         return Ok(vet);
        
    }


    [HttpPost]
    public async Task<ActionResult<VetResponse>> CreateVet(CreateVetRequest req, CancellationToken ct)
    {
        var createdVet = await service.CreateAsync(req, ct);

        return CreatedAtAction(nameof(GetById), new { id = createdVet.Id }, createdVet);
    }

    [HttpDelete("{id}")]

    public async Task<IActionResult> DeleteVet(int id, CancellationToken ct)
    {
        var vet = await service.GetByIdAsync(id, ct);

        if (vet is null)
        {
            return NotFound("Vet Not Found.");
        }

        var deleted = await service.DeleteAsync(id, ct);

        if (!deleted)
        {
            return BadRequest("Vet could not be deleted.");
        }

        return NoContent();
    }


    [HttpPut("{id}")]

    public async Task<IActionResult> UpdateVet(int id, UpdateVetRequest req, CancellationToken ct)
    {
        var vet = await service.GetByIdAsync(id, ct);

        if (vet is null)
        {
            return NotFound("Vet Not Found.");
        }

        var updated = await service.UpdateAsync(id, req, ct);

        if (!updated)
        {
            return BadRequest("Vet could not be updated.");
        }

        return NoContent();
    }


    [HttpGet("{vetId}/working-hours")]
    public async Task<ActionResult<List<WorkingHoursResponse>>> GetWorkingHours(int vetId, CancellationToken ct)
    {

            var vetIdExist = await service.ExistsAsync(vetId);

            if (!vetIdExist)
            {
                return NotFound($"Vet with ID {vetId} not found.");
            }
       
            var workingHours = await service.GetWorkingHoursAsync(vetId, ct);

            if (workingHours is null)
            {
                return NotFound($"No working hours found for Vet with ID {vetId}.");
            }

            if (workingHours.Count == 0)
            {
                return NotFound($"No working hours found for Vet with ID {vetId}.");
            }

            return Ok(workingHours);
       
    }


    [HttpPut("{id}/working-hours/{day}")]
    public async Task<IActionResult> SetWorkingHours(int id, DayOfWeek day, SetWorkingHoursRequest req, CancellationToken ct)
    {
        if (req.StartTime >= req.EndTime)
        {
            return BadRequest("Start time must be before end time.");
        }

        var updated = await service.SetWorkingHoursAsync(id, day, req, ct);
        return updated ? NoContent() : NotFound("Vet not found.");
    }

}

