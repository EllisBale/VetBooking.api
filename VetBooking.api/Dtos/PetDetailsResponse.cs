namespace VetBooking.api.Dtos;

    public class PetDetailsResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Species { get; set; } = string.Empty;
        public string Breed { get; set; } = string.Empty;
        public DateOnly DateOfBirth { get; set; }
        public bool IsDeceased { get; set; } = false;
        public DateOnly? DeceasedDate { get; set; }
        public double? WeightKg { get; set; }
        public string? Gender { get; set; }
        public bool IsNeutered { get; set; }
        public string? ColourAndMarkings { get; set; }
        public string? MicrochipNumber { get; set; }
        public string? Allergies { get; set; }
        public string? HandlingNotes { get; set; }
        public string? MedicalNotes { get; set; }
        public string? InsuranceProvider { get; set; }
        public string? PolicyNumber { get; set; }
        public int? OwnerId { get; set; }
        public OwnerResponse? Owner { get; set; }
        public List<PetAppointmentSummaryResponse> Appointments { get; set; } = new();

    }

