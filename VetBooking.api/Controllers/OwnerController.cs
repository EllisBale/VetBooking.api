using Microsoft.AspNetCore.Mvc;
using VetBooking.api.Dtos;
using VetBooking.api.Services;
namespace VetBooking.api.Controllers;

    [ApiController]
    [Route("api/[controller]")]
    public class OwnerController(IOwnerService service) : ControllerBase
    {
        [HttpGet]

        public async Task<ActionResult<List<OwnerResponse>>> GetAllOwners(CancellationToken ct)
        {
            var owners = await service.GetAllAsync(ct);

            if (owners is null || owners.Count is 0)
            {
                return NotFound("No Owners found.");
            }

            return Ok(owners);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<OwnerDetailsResponse?>> GetById(int id, CancellationToken ct)
        {
            var owner = await service.GetByIdAsync(id, ct);

            if (owner is null)
            {
                return NotFound($"Owner with ID {id} not found.");
            }

            return Ok(owner);
        }



        [HttpPost]

        public async Task<ActionResult<OwnerResponse>> CreateOwner(CreateOwnerRequest req, CancellationToken ct)
        {
            var createdOwner = await service.CreateAsync(req, ct);

            return CreatedAtAction(nameof(GetById), new { id = createdOwner.Id }, createdOwner);

        }

        [HttpDelete("{id}")]

        public async Task<IActionResult> DeleteOwner(int id, CancellationToken ct)
        {
            var owner = await service.GetByIdAsync(id, ct);

            if (owner is null)
            {
                return NotFound("Owner Not Found.");
            }

            var deleted = await service.DeleteAsync(id, ct);

            if (!deleted)
            {
                return BadRequest("Failed to delete Owner.");
            }

            return NoContent();
        }


        [HttpPut("{id}")]

        public async Task<IActionResult> UpdateOwner(int id, UpdateOwnerRequest req, CancellationToken ct)
        {
            var owner = await service.GetByIdAsync(id, ct);

            if (owner is null)
            {
                return NotFound("Owner Not Found.");
            }

            var updated = await service.UpdateAsync(id, req, ct);

            if (!updated)
            {
                return BadRequest("Failed to update Owner.");
            }

            return NoContent();
        }


    }
  
