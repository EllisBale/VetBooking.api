namespace VetBooking.api.Dtos;

public record DashboardResponse(
   
    DashboardKpis Kpis,
    List<DashboardAppointmentItem> TodaysAppointments,
    List<VetOnDuty> VetsOnDuty

);


public record DashboardKpis(
    int TotalAppointmentsToday,
    int RemainingAppointments,
    int CheckInCount,
    int VetsOnDutyCount

);


public record DashboardAppointmentItem(

    int Id,
    DateTime StartUtc,
    DateTime EndUtc,
    string Status,
    string? ExamRoom,
    int PetId,
    string PetName,
    string VetName,
    string AppointmentTypeName
);

public record VetOnDuty(
    int VetId,
    string FullName,
    TimeOnly StartTime,
    TimeOnly EndTime
);






