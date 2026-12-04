namespace VetBooking.api.Dtos;

    public class VetDetailsReponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Specialisation { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;

        public List<AppointmentSummaryResponse> Appointments { get; set; } = new();

    }

