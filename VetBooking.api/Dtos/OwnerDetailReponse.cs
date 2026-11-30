
namespace VetBooking.api.Dtos;

    public class OwnerDetailReponse
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public string PhoneNumber { get; set; } = string.Empty;

        public bool IsActive { get; set; }

        public int PetCount { get; set; }

        public List<PetSummaryResponse> Pets { get; set; } = new();

        public List<AppointmentSummaryResponse> Appointments { get; set; } = new();

    }

