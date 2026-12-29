using Microsoft.EntityFrameworkCore;
using VetBooking.api.Data;
using VetBooking.api.Dtos;
using VetBooking.api.Models;

namespace VetBooking.api.Services;

    public class VetScheduleService(AppDbContext context) : IVetScheduleService
    {
        
        public async Task<List<VetScheduleOverrideResponse>> GetAllOverridesAsync(int vetId, CancellationToken ct)
        {
            return await context.VetScheduleOverrides
                .AsNoTracking()
                .Where(o => o.VetId == vetId)
                .OrderBy(o => o.Date)
                .Select(o => ToResponse(o))
                .ToListAsync(ct);

        }


        public async Task<VetScheduleOverrideResponse?> GetOverrideByIdAsync(int id, CancellationToken ct)
        {
            return await context.VetScheduleOverrides
                .Where(o => o.Id == id)
                .Select(o => ToResponse(o))
                .FirstOrDefaultAsync(ct);
        }

            

        public async Task<VetScheduleOverrideResponse> CreateOverrideAsync(CreateVetScheduleOverrideRequest req, CancellationToken ct)
        {
            if (req is null)
            {
                throw new ArgumentException("VetSchedule request cannot be null.");
            }


            var vetExists = await context.Vets.AnyAsync(v => v.Id == req.VetId, ct);

            if (!vetExists)
            {
                throw new ArgumentException($"Vet ID {req.VetId} does not exist.");
            }

            if (req.IsAvailable)
            {
                if (!req.StartTime.HasValue || !req.EndTime.HasValue) 
                {
                    throw new ArgumentException("StartTime and EndTime are required when isAvailable is true.");
                }

                if (req.StartTime.Value >= req.EndTime.Value)
                {
                    throw new ArgumentException("StartTime must be earlier than EndTime.");
                }
            }

            var overrideEntity = new VetScheduleOverride
            {
                VetId = req.VetId,
                IsAvailable = req.IsAvailable,
                Date = req.Date,
                StartTime = req.StartTime,
                EndTime = req.EndTime,
                Reason = req.Reason

            };

            try
            {
                context.VetScheduleOverrides.Add(overrideEntity);
                await context.SaveChangesAsync(ct);
            }
            
            catch (DbUpdateException ex)
            {
                throw new ArgumentException("Could not save the schedule override due to a database conflict.", ex);
            }

            return new VetScheduleOverrideResponse
            {
                Id = overrideEntity.Id,
                VetId = overrideEntity.VetId,
                IsAvailable = overrideEntity.IsAvailable,
                Date = overrideEntity.Date,
                StartTime = overrideEntity.StartTime,
                EndTime = overrideEntity.EndTime,
                Reason = overrideEntity.Reason
            };


        }


        public async Task<bool> DeleteOverrideAsync(int id, CancellationToken ct)
        {
            var overrideEntity = await context.VetScheduleOverrides.FindAsync([id], ct);

            if (overrideEntity is null)
            {
                return false;
            }

            try
            {
                context.VetScheduleOverrides.Remove(overrideEntity);
                await context.SaveChangesAsync(ct);
                
            }

            catch (DbUpdateException ex)
            {
                throw new InvalidOperationException("An error occurred while deleting Vet Schedule Override.", ex);
            }

            return true;
        }



        private static VetScheduleOverrideResponse ToResponse(VetScheduleOverride o) => new()
        {
            Id = o.Id,
            VetId = o.VetId,
            Date = o.Date,
            StartTime = o.StartTime,
            EndTime = o.EndTime,
            IsAvailable = o.IsAvailable,
            Reason = o.Reason
        };

    }

