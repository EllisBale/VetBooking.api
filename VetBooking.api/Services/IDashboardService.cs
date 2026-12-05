using VetBooking.api.Dtos;

namespace VetBooking.api.Services;

    public interface IDashboardService
    {
        Task<DashboardResponse> GetDashboardDataAsync(CancellationToken ct);
    }

