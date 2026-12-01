using VetBooking.api.Dtos;

namespace VetBooking.api.Services;

    public interface IPetService
    {
        Task<List<PetResponse>> GetAllAsync(CancellationToken ct);

        Task<PetDetailsResponse?> GetByIdAsync(int id, CancellationToken ct);

        Task<PetDetailsResponse?> CreateAsync(CreatePetRequest req, CancellationToken ct);

        Task<bool> DeleteAsync(int id, CancellationToken ct);

        Task<bool> UpdateAsync(int id, UpdatePetRequest req, CancellationToken ct);
    }

