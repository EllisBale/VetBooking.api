using Microsoft.EntityFrameworkCore;
using VetBooking.api.Data;
using VetBooking.api.Dtos;


namespace VetBooking.api.Services;

    public class DashboardService(AppDbContext context) : IDashboardService
    {
        public async Task<DashboardResponse> GetDashboardDataAsync(TimeOnly endTime, TimeOnly startTime, CancellationToken ct) {

            var today = DateTime.UtcNow.Date;
            var tomorrow = today.AddDays(1);
            var dayOfWeek = today.DayOfWeek;
           

        var app = await context.Appointments
                .AsNoTracking()
                .Where(a => a.StartUtc.Date == today)
                .Include(a => a.Pet)
                .Include(a => a.Vet)
                .Include(a => a.AppointmentType)
                .OrderBy(a => a.StartUtc)
                .ToListAsync(ct);


        var vetOnDuty = await context.VetWorkingHours
             .Where(wh => wh.DayOfWeek == dayOfWeek 
                        && wh.StartTime < endTime
                        && wh.EndTime > startTime)
             .Select(wh => new VetOnDuty(
                  wh.VetId,
                  wh.Vet.Name,
                  wh.StartTime,
                  wh.EndTime

              ))
             .ToListAsync(ct);


        var appointmentItems = app.Select(a => new DashboardAppointmentItem(
                a.Id,
                a.StartUtc,
                a.EndUtc,
                a.Status.ToString(),
                a.ExamRoom ?? null,
                a.PetId,
                a.Pet.Name,
                a.Vet.Name,
                a.AppointmentType.Name
            )).ToList();


            int totalToday = app.Count;
            int checkedInCount = appointmentItems.Count(a => a.Status.Equals("CheckedIn", StringComparison.OrdinalIgnoreCase));
            int remainingCount = appointmentItems.Count(a => !a.Status.Equals("Completed", StringComparison.OrdinalIgnoreCase) && !a.Status.Equals("Cancelled", StringComparison.OrdinalIgnoreCase));
            int vetsOnDutyCount = vetOnDuty.Count;
           

            
            var kpis = new DashboardKpis(
                TotalAppointmentsToday: totalToday,
                RemainingAppointments: remainingCount,
                CheckInCount: checkedInCount,
                VetsOnDutyCount: vetsOnDutyCount
            

            );


            return new DashboardResponse(kpis, appointmentItems, vetOnDuty);

        }
    }

