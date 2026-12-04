using Microsoft.EntityFrameworkCore;
using VetBooking.api.Data;
using VetBooking.api.Dtos;
using VetBooking.api.Models;

namespace VetBooking.api.Services;

public class VetService(AppDbContext context) : IVetService
{
    public async Task<List<VetResponse>> GetAllAsync(CancellationToken ct)
        => await context.Vets
                .Select(vet => new VetResponse
                {
                    Id = vet.Id,
                    Name = vet.Name,
                    Specialisation = vet.Specialisation,
                    Email = vet.Email,
                    PhoneNumber = vet.PhoneNumber
                })  
                .ToListAsync(ct);

    public async Task<VetResponse?> GetByIdAsync(int id, CancellationToken ct)
        => await context.Vets
                .Where(vet => vet.Id == id)
                .Select(vet => new VetResponse
                {
                    Id = vet.Id,
                    Name = vet.Name,
                    Specialisation = vet.Specialisation,
                    Email = vet.Email,
                    PhoneNumber = vet.PhoneNumber
                })
                .FirstOrDefaultAsync(ct);


    public async Task<VetResponse> CreateAsync(CreateVetRequest req, CancellationToken ct)
    {

        if (await context.Vets.AnyAsync(v => v.Email == req.Email, ct))
        {
            throw new ArgumentException($"A vet with the email {req.Email} already exists.");
        }

        var vet = new Vet
        {
            Name = req.Name,
            Specialisation = req.Specialisation,
            Email = req.Email,
            PhoneNumber = req.PhoneNumber
        };


        try
        {
            context.Vets.Add(vet);
            await context.SaveChangesAsync(ct);
        }

        catch (DbUpdateException ex)
        {
            throw new ArgumentException("A vet with this email or phone number already exists.", ex);
        }


        return new VetResponse
        {
            Id = vet.Id,
            Name = vet.Name,
            Specialisation = vet.Specialisation,
            Email = vet.Email,
            PhoneNumber = vet.PhoneNumber
        };
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct)
    {
        var vet = await context.Vets.FindAsync([id], ct);

        if (vet is null)
        {
            return false;
        }


        try
        {
            context.Vets.Remove(vet);
            await context.SaveChangesAsync(ct);
        }

        catch (DbUpdateException ex)
        {
            throw new InvalidOperationException("Could not delete this vet due to existing database constraints.", ex);
        }

        return true;
    }


    public async Task<bool> UpdateAsync(int id, UpdateVetRequest req, CancellationToken ct)
    {
        var vet = await context.Vets.FindAsync([id], ct);

        if (vet is null)
        {
            return false;
        }

        if (await context.Vets.AnyAsync(v => v.Email == req.Email && v.Id != id, ct))
        {
            throw new ArgumentException($"A vet with the email {req.Email} already exists.");
        }

        vet.Name = req.Name;
        vet.Specialisation = req.Specialisation;
        vet.Email = req.Email;
        vet.PhoneNumber = req.PhoneNumber;

        try
        {
            await context.SaveChangesAsync(ct);
        }

        catch (DbUpdateException ex)
        {
            throw new ArgumentException("A vet with this email or phone number already exists.", ex);
        }

        return true;
    }


    public async Task<bool> ExistsAsync(int id)
    {
        return await context.Vets.AnyAsync(v => v.Id == id);
    }


    public async Task<List<WorkingHoursResponse>> GetWorkingHoursAsync(int vetId, CancellationToken ct)
    {
        var vetExists = await context.Vets.AnyAsync(v => v.Id == vetId, ct);

        if (!vetExists)
        {
            throw new ArgumentException($"Vet ID {vetId} does not exist.");
        }

 
        return await context.VetWorkingHours
           .Where(wh => wh.VetId == vetId)
           .OrderBy(wh => wh.DayOfWeek)
           .Select(wh => new WorkingHoursResponse
           {
               DayOfWeek = wh.DayOfWeek,
               StartTime = wh.StartTime,
               EndTime = wh.EndTime
           })
           .ToListAsync(ct);
    }

    public async Task<bool> SetWorkingHoursAsync(int vetId, DayOfWeek day, SetWorkingHoursRequest req, CancellationToken ct)
    {
        if (!await context.Vets.AnyAsync(v => v.Id == vetId, ct))
        {
            return false;
        }

        var hours = await context.VetWorkingHours.FirstOrDefaultAsync(wh => wh.VetId == vetId && wh.DayOfWeek == day, ct);

        if (hours is null)
        {
            hours = new WorkingHours
            {
                VetId = vetId,
                DayOfWeek = day,
                StartTime = req.StartTime,
                EndTime = req.EndTime
            };
            context.VetWorkingHours.Add(hours);
        }
        else
        {
            hours.StartTime = req.StartTime;
            hours.EndTime = req.EndTime;
        }

        try
        {
            await context.SaveChangesAsync(ct);
        }

        catch (DbUpdateException ex)
        {
            throw new ArgumentException("Could not set working hours due to existing database constraints.", ex);
        }

        return true;

    }



}


