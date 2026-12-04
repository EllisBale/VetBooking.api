using VetBooking.api.Dtos;
namespace VetBooking.api.Services;

    public interface IVetService
    {
        Task<List<VetResponse>> GetAllAsync(CancellationToken ct);

        Task<VetDetailsReponse?> GetByIdAsync(int id, CancellationToken ct);

        Task<VetResponse> CreateAsync(CreateVetRequest req, CancellationToken ct);

        Task<bool> DeleteAsync(int id, CancellationToken ct);

        Task<bool> UpdateAsync(int id, UpdateVetRequest req, CancellationToken ct);

        Task<bool> ExistsAsync(int id);

        Task<List<WorkingHoursResponse>> GetWorkingHoursAsync(int vetId, CancellationToken ct);

        Task<bool> SetWorkingHoursAsync(int vetId, DayOfWeek day, SetWorkingHoursRequest req, CancellationToken ct);

    }

