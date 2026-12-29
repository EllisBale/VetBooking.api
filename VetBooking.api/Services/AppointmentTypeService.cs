using Microsoft.EntityFrameworkCore;
using VetBooking.api.Data;
using VetBooking.api.Dtos;
using VetBooking.api.Models;
namespace VetBooking.api.Services;


    public class AppointmentTypeService(AppDbContext context) : IAppointmentTypeService
    {


        private static AppointmentTypeResponse ToAppointmentTypeResponse(AppointmentType app) => new()
        {
            Id = app.Id,
            Name = app.Name,
            DurationInMinutes = app.DurationInMinutes,
            Price = app.Price
        };


        public async Task<List<AppointmentTypeResponse>> GetAllAsync(CancellationToken ct)
        {
            var appointments = await context.AppointmentTypes
                .AsNoTracking()
                .ToListAsync(ct);

            return [..appointments.Select(ToAppointmentTypeResponse)];
        }


        public async Task<AppointmentTypeResponse?> GetByIdAsync(int id, CancellationToken ct)
        {

            var appointmentType = await context.AppointmentTypes
                .AsNoTracking()
                .FirstOrDefaultAsync(app => app.Id == id, ct);

            return appointmentType is null ? null : ToAppointmentTypeResponse(appointmentType);


        }

        public async Task<AppointmentTypeResponse> CreateAsync(CreateAppointmentTypeRequest req, CancellationToken ct)
        {
           
            var appointmentType = new AppointmentType
            {
                Name = req.Name,
                DurationInMinutes = req.DurationInMinutes,
                Price = req.Price
            };


            try
            {
                context.AppointmentTypes.Add(appointmentType);
                await context.SaveChangesAsync(ct);
            }

            catch (DbUpdateException ex)
            {
                throw new ArgumentException("Failed to create AppointmentType.", ex);
            }


            return new AppointmentTypeResponse
            {
                Id = appointmentType.Id,
                Name = appointmentType.Name,
                DurationInMinutes = appointmentType.DurationInMinutes,
                Price = appointmentType.Price
            };
        }

        public async Task<bool> DeleteAsync(int id, CancellationToken ct)
        {
            var appointmentType = await context.AppointmentTypes.FindAsync([id], ct);

            if (appointmentType is null)
            {
                return false;
            }

            try
            {
                context.AppointmentTypes.Remove(appointmentType);
                await context.SaveChangesAsync(ct);
            }

            catch (DbUpdateException ex)
            {
                throw new InvalidOperationException("Could not delete this AppointmentType due to existing database constraints.", ex);
            }

            return true;
        }


        public async Task<bool> UpdateAsync(int id, UpdateAppointmentTypeRequest req, CancellationToken ct)
        {
            var appointmentType = await context.AppointmentTypes.FindAsync([id], ct);

            if (appointmentType is null)
            {
                return false;
            }

            appointmentType.Name = req.Name;
            appointmentType.DurationInMinutes = req.DurationInMinutes;
            appointmentType.Price = req.Price;

            try
            {
                await context.SaveChangesAsync(ct);
            }

            catch (DbUpdateException ex)
            {
                throw new ArgumentException("Failed to update AppointmentType.", ex);
            }
        
            return true;
        }


    }

    