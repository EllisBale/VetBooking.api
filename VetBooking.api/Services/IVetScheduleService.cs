using VetBooking.api.Dtos;

namespace VetBooking.api.Services;

    public interface IVetScheduleService
    {
        Task<List<VetScheduleOverrideResponse>> GetAllOverridesAsync(int vetId, CancellationToken ct);
        Task<VetScheduleOverrideResponse?> GetOverrideByIdAsync(int id, CancellationToken ct);
        Task<VetScheduleOverrideResponse> CreateOverrideAsync (CreateVetScheduleOverrideRequest req, CancellationToken ct);
        Task<bool> DeleteOverrideAsync(int id, CancellationToken ct);
        
    }

