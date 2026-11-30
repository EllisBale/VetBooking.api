namespace VetBooking.api.Dtos;

    public class OwnerAppointmentSummary
    {
        public int Id { get; set; }
        public DateTime StartUtc { get; set; }
        public string PetName { get; set; } = string.Empty;
        public string AppointmentTypeName { get; set; } = string.Empty;
    }

