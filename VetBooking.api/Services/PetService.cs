using Microsoft.EntityFrameworkCore;
using VetBooking.api.Data;
using VetBooking.api.Dtos;
using VetBooking.api.Models;

namespace VetBooking.api.Services;

    public class PetService(AppDbContext context) : IPetService
    {

        private static PetDetailsResponse ToPetDetailsResponse(Pet pet) => new()
        {
            Id = pet.Id,
            Name = pet.Name,
            Species = pet.Species,
            Breed = pet.Breed,
            DateOfBirth = pet.DateOfBirth,
            IsDeceased = pet.IsDeceased,
            DeceasedDate = pet.DeceasedDate,
            WeightKg = pet.WeightKg,
            Gender = pet.Gender,
            IsNeutered = pet.IsNeutered,
            ColourAndMarkings = pet.ColourAndMarkings,
            MicrochipNumber = pet.MicrochipNumber,
            Allergies = pet.Allergies,
            HandlingNotes = pet.HandlingNotes,
            MedicalNotes = pet.MedicalNotes,
            InsuranceProvider = pet.InsuranceProvider,
            PolicyNumber = pet.PolicyNumber,
            OwnerId = pet.OwnerId ?? 0,
            Owner = pet.Owner != null ? new OwnerResponse
            {
                Id = pet.Owner.Id,
                Name = pet.Owner.Name,
                Email = pet.Owner.Email,
                Address = pet.Owner.Address,
                PhoneNumber = pet.Owner.PhoneNumber
            } : null,

            Appointments = []

        };




        public async Task<List<PetResponse>> GetAllAsync(CancellationToken ct)
            => await context.Pets
                    .AsNoTracking()
                    .Select(pet => new PetResponse
                    {
                        Id = pet.Id,
                        Name = pet.Name,
                        Species = pet.Species,
                        Breed = pet.Breed,
                        DateOfBirth = pet.DateOfBirth,
                        IsDeceased = pet.IsDeceased,
                        OwnerId = pet.OwnerId ?? 0,
                        OwnerName = pet.Owner !=  null ? pet.Owner.Name : "No Owner"
                    })
                    .ToListAsync(ct);


        public async Task<PetDetailsResponse?> GetByIdAsync(int id, CancellationToken ct)
            => await context.Pets
                    .AsNoTracking()
                    .Where(pet => pet.Id == id)
                    .Select(pet => new PetDetailsResponse
                    {
                        Id = pet.Id,
                        Name = pet.Name,
                        Species = pet.Species,
                        Breed = pet.Breed,
                        DateOfBirth = pet.DateOfBirth,
                        IsDeceased = pet.IsDeceased,
                        DeceasedDate = pet.DeceasedDate,
                        WeightKg = pet.WeightKg,
                        Gender = pet.Gender,
                        IsNeutered = pet.IsNeutered,
                        ColourAndMarkings = pet.ColourAndMarkings,
                        MicrochipNumber = pet.MicrochipNumber,
                        Allergies = pet.Allergies,
                        HandlingNotes = pet.HandlingNotes,
                        MedicalNotes = pet.MedicalNotes,
                        InsuranceProvider = pet.InsuranceProvider,
                        PolicyNumber = pet.PolicyNumber,
                        OwnerId = pet.OwnerId ?? 0,
                        Owner = pet.Owner != null ? new OwnerResponse
                        {
                            Id = pet.Owner.Id,
                            Name = pet.Owner.Name,
                            Email = pet.Owner.Email,
                            Address = pet.Owner.Address,
                            PhoneNumber = pet.Owner.PhoneNumber
                        } : null,

                       Appointments = pet.Appointments
                        .OrderByDescending(a => a.StartUtc)
                        .Take(10)
                        .Select(a => new PetAppointmentSummaryResponse
                        {
                           Id = a.Id,
                           StartUtc = a.StartUtc,
                           Status = a.Status,
                           AppointmentTypeName = a.AppointmentType.Name,
                           VetName = a.Vet.Name
                        }).ToList()



                    })
                    .FirstOrDefaultAsync(ct);


        public async Task<PetDetailsResponse?> CreateAsync(CreatePetRequest req, CancellationToken ct)
        {

            if (req.OwnerId.HasValue)
            {
                var ownerExists = await context.Owners.AnyAsync(owner => owner.Id == req.OwnerId, ct);

                if (!ownerExists)
                {
                    return null;
                }
            }
 

            var pet = new Pet
            {
                Name = req.Name,
                Species = req.Species,
                Breed = req.Breed,
                DateOfBirth = req.DateOfBirth,
                IsDeceased = req.IsDeceased,
                DeceasedDate = req.DeceasedDate,
                WeightKg = req.WeightKg,
                Gender = req.Gender,
                IsNeutered = req.IsNeutered,
                ColourAndMarkings = req.ColourAndMarkings,
                MicrochipNumber = req.MicrochipNumber,
                Allergies = req.Allergies,
                HandlingNotes = req.HandlingNotes,
                MedicalNotes = req.MedicalNotes,
                InsuranceProvider = req.InsuranceProvider,
                PolicyNumber = req.PolicyNumber,
                OwnerId = req.OwnerId
            };

            try
            {
                context.Pets.Add(pet);
                await context.SaveChangesAsync(ct);
            }

            catch (DbUpdateException ex)
            {
                throw new ArgumentException("An error occurred while creating the pet.", ex);
            }


            return ToPetDetailsResponse(pet);
            
        }


       public async Task<bool> DeleteAsync(int id, CancellationToken ct)
       {
            var pet = await context.Pets.FindAsync([id], ct);

            if (pet is null)
            {
                return false;
            }

            try
            {
                context.Pets.Remove(pet);
                await context.SaveChangesAsync(ct);
            }
            
            catch (DbUpdateException ex)
            {
                throw new ArgumentException("Could not delete this pet due to existing database constraints.", ex);
            }

            return true;
       }


        public async Task<bool> UpdateAsync(int id, UpdatePetRequest req, CancellationToken ct)
        {
            var pet = await context.Pets.FindAsync([id], ct);
            var ownerExists = await context.Owners.AnyAsync(owner => owner.Id == req.OwnerId, ct);

            if (pet is null || !ownerExists)
            {
               return false;
            }

            pet.Name = req.Name;
            pet.Species = req.Species;
            pet.Breed = req.Breed;
            pet.DateOfBirth = req.DateOfBirth;
            pet.IsDeceased = req.IsDeceased;
            pet.DeceasedDate = req.DeceasedDate;
            pet.WeightKg = req.WeightKg;
            pet.Gender = req.Gender;
            pet.IsNeutered = req.IsNeutered;
            pet.ColourAndMarkings = req.ColourAndMarkings;
            pet.MicrochipNumber = req.MicrochipNumber;
            pet.Allergies = req.Allergies;
            pet.HandlingNotes = req.HandlingNotes;
            pet.MedicalNotes = req.MedicalNotes;
            pet.InsuranceProvider = req.InsuranceProvider;
            pet.PolicyNumber = req.PolicyNumber;
            pet.OwnerId = req.OwnerId;
            

            try
            {
               await context.SaveChangesAsync(ct);
            }

            catch (DbUpdateException ex)
            {
                throw new ArgumentException("An error occurred while updating the pet.", ex);
            }

            return true;
        }
        
    }

