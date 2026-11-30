using Microsoft.EntityFrameworkCore;
using VetBooking.api.Data;
using VetBooking.api.Dtos;
using VetBooking.api.Models;

namespace VetBooking.api.Services;

public class OwnerService(AppDbContext context) : IOwnerService
{
    public async Task<List<OwnerResponse>> GetAllAsync(CancellationToken ct)
       => await context.Owners
             .Select(owner => new OwnerResponse
             {
                 Id = owner.Id,
                 Name = owner.Name,
                 Email = owner.Email,
                 Address = owner.Address,
                 PhoneNumber = owner.PhoneNumber,
                 IsActive = owner.IsActive,
                 PetCount = owner.Pets.Count

             })
            .ToListAsync(ct);


    public async Task<OwnerDetailReponse?> GetByIdAsync(int id, CancellationToken ct)
        => await context.Owners
            .Where(owner => owner.Id == id)
            .Select(owner => new OwnerDetailReponse
            {
                Id = owner.Id,
                Name = owner.Name,
                Email = owner.Email,
                Address = owner.Address,
                PhoneNumber = owner.PhoneNumber,
                IsActive = owner.IsActive,
                PetCount = owner.Pets.Count,

                Pets = owner.Pets.Select(p => new PetSummaryResponse
                {
                    Id = p.Id,
                    Name = p.Name,
                    Species = p.Species,
                    Breed = p.Breed,
                    DateOfBirth = p.DateOfBirth,
                    IsDeceased = p.IsDeceased

                }).ToList(),

                Appointments = owner.Appointments.Select(a => new AppointmentSummaryResponse
                {
                    Id = a.Id,
                    StartUtc = a.StartUtc,
                    EndUtc = a.EndUtc,
                    Status = a.Status,
                    AppointmentTypeName = a.AppointmentType.Name,
                    PetName = a.Pet.Name,
                    OwnerName = owner.Name,
                    VetName = a.Vet.Name,
                    ExamRoom = a.ExamRoom

                }).ToList()


            }).FirstOrDefaultAsync(ct);



    public async Task<OwnerResponse> CreateAsync(CreateOwnerRequest req, CancellationToken ct)
    {
        if (await context.Owners.AnyAsync(o => o.Email == req.Email, ct))
        {
            throw new ArgumentException($"An owner with the email {req.Email} already exists.");
        }

        var owner = new Owner
        {
            Name = req.Name,
            Email = req.Email,
            Address = req.Address,
            PhoneNumber = req.PhoneNumber,
            IsActive = req.IsActive
        };


        try
        {
            context.Owners.Add(owner);
            await context.SaveChangesAsync(ct);
        }

        catch (DbUpdateException ex)
        {
            throw new ArgumentException("An Owner with this email already exists.", ex);
        }

        return new OwnerResponse
        {
            Id = owner.Id,
            Name = owner.Name,
            Email = owner.Email,
            Address = owner.Address,
            PhoneNumber = owner.PhoneNumber,
            IsActive = owner.IsActive
        };
    }


    public async Task<bool> DeleteAsync(int id, CancellationToken ct)
    {
        var owner = await context.Owners.FindAsync([id], ct);

        if (owner is null) {

            return false;
        }


        try
        {
            context.Owners.Remove(owner);
            await context.SaveChangesAsync(ct);
        }

        catch (DbUpdateException ex)
        {
            throw new InvalidOperationException("Could not delete this Owner due to existing database constraints.", ex);
        }

        return true;
    }


    public async Task<bool> UpdateAsync(int id, UpdateOwnerRequest req, CancellationToken ct)
    {
        var owner = await context.Owners.FindAsync([id], ct);

        if (owner is null)
        {
            return false;
        }

        if (await context.Owners.AnyAsync(o => o.Email == req.Email && o.Id != id, ct))
        {
            throw new ArgumentException($"An owner with the email {req.Email} already exists.");
        }

        owner.Name = req.Name;
        owner.Email = req.Email;
        owner.Address = req.Address;
        owner.PhoneNumber = req.PhoneNumber;
        owner.IsActive = req.IsActive;

        try
        {
           await context.SaveChangesAsync(ct);
        }

        catch (DbUpdateException ex)
        {
            throw new ArgumentException("An Owner with this email already exists.", ex);
        }

        return true;

    }

}
