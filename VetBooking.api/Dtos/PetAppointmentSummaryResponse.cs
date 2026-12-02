using VetBooking.api.Models;

namespace VetBooking.api.Dtos;

    public class PetAppointmentSummaryResponse
    {
        public int Id { get; set; }
        public DateTime StartUtc { get; set; }
        public AppointmentStatus Status { get; set; }
        public string AppointmentTypeName { get; set; } = string.Empty;
        public string VetName { get; set; } = string.Empty;

    }

