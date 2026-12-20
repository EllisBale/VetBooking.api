using Microsoft.EntityFrameworkCore;
using VetBooking.api.Data;
using VetBooking.api.Dtos;
using VetBooking.api.Models;

namespace VetBooking.api.Services;

public class AppointmentService(AppDbContext context) : IAppointmentService
{

    public async Task<List<AppointmentDetailsResponse>> GetAllAsync(CancellationToken ct)
    {
        return await context.Appointments
            .Select(app => new AppointmentDetailsResponse
            {
                Id = app.Id,
                StartUtc = app.StartUtc,
                EndUtc = app.EndUtc,
                Status = app.Status,
                Notes = app.Notes,
                ExamRoom = app.ExamRoom,
                OwnerId = app.OwnerId,
                OwnerName = app.Owner.Name,
                OwnerEmail = app.Owner.Email,
                OwnerPhoneNumber = app.Owner.PhoneNumber,

                AppointmentType = new AppointmentTypeResponse
                {
                    Id = app.AppointmentType.Id,
                    Name = app.AppointmentType.Name,
                    DurationInMinutes = app.AppointmentType.DurationInMinutes,
                    Price = app.AppointmentType.Price
                },

                Pet = new PetResponse 
                {
                    Id = app.Pet.Id,
                    Name = app.Pet.Name,
                    Species = app.Pet.Species,
                    Breed = app.Pet.Breed,
                    DateOfBirth = app.Pet.DateOfBirth,
                    OwnerId = app.OwnerId,
                    OwnerName = app.Owner.Name

                },

                Vet = new VetResponse
                {
                    Id = app.Vet.Id,
                    Name = app.Vet.Name,
                    Specialisation = app.Vet.Specialisation
                }

            }).ToListAsync(ct);
    }


    public async Task<List<AppointmentSummaryResponse>> GetCalendarAsync(DateTime startUtc, DateTime endUtc, CancellationToken ct)
    {
        return await context.Appointments
            .Where(app => app.StartUtc >= startUtc && app.EndUtc <= endUtc)
            .Select(app => new AppointmentSummaryResponse
            {
                Id = app.Id,
                StartUtc = app.StartUtc,
                EndUtc = app.EndUtc,
                Status = app.Status,
                AppointmentTypeName = app.AppointmentType.Name,
                PetName = app.Pet.Name,
                OwnerName = app.Owner.Name,
                VetName = app.Vet.Name,
                ExamRoom = app.ExamRoom

            })
            .ToListAsync(ct);
    }   



    public async Task<AppointmentDetailsResponse?> GetByIdAsync(int id, CancellationToken ct)
    {

        if (id <= 0)
        {
            throw new ArgumentException("Appointment ID must be greater than zero.");
        }

        return await context.Appointments
            .Where(a => a.Id == id)
            .Select(a => new AppointmentDetailsResponse
                {
                    Id = a.Id,
                    StartUtc = a.StartUtc,
                    EndUtc = a.EndUtc,
                    Status = a.Status,
                    Notes = a.Notes,
                    ExamRoom = a.ExamRoom,
                    OwnerId = a.OwnerId,
                    OwnerName = a.Owner.Name,
                    OwnerEmail = a.Owner.Email,
                    OwnerPhoneNumber = a.Owner.PhoneNumber,

                    AppointmentType = new AppointmentTypeResponse
                    {
                        Id = a.AppointmentType.Id,
                        Name = a.AppointmentType.Name,
                        DurationInMinutes = a.AppointmentType.DurationInMinutes,
                        Price = a.AppointmentType.Price
                    },

                    Pet = new PetResponse
                    {
                        Id = a.Pet.Id,
                        Name = a.Pet.Name,
                        Species = a.Pet.Species,
                        Breed = a.Pet.Breed,
                        DateOfBirth = a.Pet.DateOfBirth,
                        OwnerId = a.OwnerId
                    },
                    Vet = new VetResponse
                    {
                        Id = a.Vet.Id,
                        Name = a.Vet.Name,
                        Specialisation = a.Vet.Specialisation
                    }
                }


            ).FirstOrDefaultAsync(ct);

 

    }


    public async Task<bool> HasAppointmentOverlapAsync(int vetId, int petId, DateTime reqStart, DateTime reqEnd)
        {
           return await context.Appointments
                .Where(a => a.VetId == vetId || a.PetId == petId && a.Status != AppointmentStatus.Cancelled)
                .AnyAsync(a => reqStart < a.EndUtc && reqEnd > a.StartUtc);
        }
        

    public async Task<AppointmentDetailsResponse?> CreateAsync(CreateAppointmentRequest req, CancellationToken ct)
    {

        await using var transaction = await context.Database.BeginTransactionAsync(System.Data.IsolationLevel.Serializable, ct);


        try
        {

            if (req is null)
            {
                throw new ArgumentException("Appointment request cannot be null.");
            }

            if (req.StartUtc >= req.EndUtc)
            {
                throw new ArgumentException("Start time must be before end time.");
            }

            if (req.PetId is null || req.PetId <= 0 ||
                req.VetId is null || req.VetId <= 0 ||
                req.AppointmentTypeId is null || req.AppointmentTypeId <= 0)
            {
                throw new ArgumentException("A valid PetId, VetId, and AppointmentTypeId are required.");
            }

            var pet = await context.Pets.FirstOrDefaultAsync(p => p.Id == req.PetId, ct);
            var vetExists = await context.Vets.AnyAsync(v => v.Id == req.VetId, ct);
            var appointmentTypeExists = await context.AppointmentTypes.AnyAsync(at => at.Id == req.AppointmentTypeId, ct);

            if (pet is null)
            {
                throw new ArgumentException($"Pet ID {req.PetId} does not exist.");
            }

            if (!vetExists)
            {
                throw new ArgumentException($"Vet ID {req.VetId} does not exist.");
            }

            if (!appointmentTypeExists)
            {
                throw new ArgumentException($"Appointment Type ID {req.AppointmentTypeId} does not exist.");
            }

            var dayOfWeek = req.StartUtc.DayOfWeek;
            var requestedStartTime = TimeOnly.FromDateTime(req.StartUtc);
            var requestedEndTime = TimeOnly.FromDateTime(req.EndUtc);


            var workingHours = await context.VetWorkingHours
                .FirstOrDefaultAsync(wh => wh.VetId == req.VetId && wh.DayOfWeek == dayOfWeek, ct);

            if (workingHours is not null)
            {


                if (requestedStartTime < workingHours.StartTime || requestedEndTime > workingHours.EndTime)
                {
                    throw new InvalidOperationException($"Appointment time must be between {workingHours.StartTime} and {workingHours.EndTime}.");
                }


                var hasOverlap = await HasAppointmentOverlapAsync(req.VetId.Value, req.PetId.Value, req.StartUtc, req.EndUtc);


                var appointment = new Appointment
                {
                    StartUtc = req.StartUtc,
                    EndUtc = req.EndUtc,
                    Status = req.Status,
                    Notes = req.Notes,
                    PetId = req.PetId ?? 0,
                    VetId = req.VetId ?? 0,
                    AppointmentTypeId = req.AppointmentTypeId ?? 0,
                    ExamRoom = req.ExamRoom,
                    OwnerId = pet.OwnerId ?? 0,
                };


                if (hasOverlap)
                {
                    throw new InvalidOperationException("The selected time slot conflicts with an existing appointment.");
                }


                context.Appointments.Add(appointment);
                await context.SaveChangesAsync(ct);
                await transaction.CommitAsync(ct);

                var createdAppointment = await GetByIdAsync(appointment.Id, ct);
                return createdAppointment!;
            }



            throw new InvalidOperationException("The vet does not work on this day.");
        }

        catch (Exception)
        {
            await transaction.RollbackAsync(ct);
            throw;
        }

 

    }


    public async Task<bool> DeleteAsync(int id, CancellationToken ct)
    {
        var app = await context.Appointments.FindAsync([id], ct);

        if (app is null)
        {
            return false;
        }

        try
        {
            context.Appointments.Remove(app);
            await context.SaveChangesAsync(ct);
        }

        catch (DbUpdateException ex)
        {
            throw new ArgumentException("Could not delete this Appointment due to existing database constraints.", ex);
        }

        return true;
    }



}

