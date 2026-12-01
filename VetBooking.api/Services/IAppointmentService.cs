using VetBooking.api.Dtos;

namespace VetBooking.api.Services;

    public interface IAppointmentService
    {
        Task<List<AppointmentDetailsResponse>> GetAllAsync(CancellationToken cancellationToken);

        Task<List<AppointmentSummaryResponse>> GetCalendarAsync(DateTime startUtc, DateTime endUtc, CancellationToken ct);

        Task<AppointmentDetailsResponse?> GetByIdAsync(int id, CancellationToken cancellationToken);

        Task<AppointmentDetailsResponse?> CreateAsync(CreateAppointmentRequest request, CancellationToken cancellationToken);

        Task<bool> HasAppointmentOverlapAsync(int vetId, int petId, DateTime requestedStart, DateTime requestedEnd);

        Task<bool> DeleteAsync(int id, CancellationToken cancellationToken);

    }

