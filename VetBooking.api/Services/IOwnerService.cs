using VetBooking.api.Dtos;
namespace VetBooking.api.Services;

    public interface IOwnerService
    {
        Task<List<OwnerResponse>> GetAllAsync(CancellationToken ct);

        Task<OwnerDetailsResponse?> GetByIdAsync(int id, CancellationToken ct);

        Task<OwnerResponse> CreateAsync(CreateOwnerRequest req, CancellationToken ct);

        Task<bool> DeleteAsync(int id, CancellationToken ct);

        Task<bool> UpdateAsync(int id, UpdateOwnerRequest req, CancellationToken ct);

    }

