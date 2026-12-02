using System.ComponentModel;
using System.ComponentModel.DataAnnotations;


namespace VetBooking.api.Dtos;

    public class CreatePetRequest
    {
        [Required(ErrorMessage = "Pet name is required.")]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Species name is required.")]
        [StringLength(100)]
        public string Species { get; set; } = string.Empty;


        [StringLength(200)]
        public string Breed { get; set; } = string.Empty;

        [Required(ErrorMessage = "Date of birth is required.")]
        public DateOnly DateOfBirth { get; set; }

        [DefaultValue(false)]
        public bool IsDeceased { get; set; } = false;

        public DateTime? DeceasedDate { get; set; }

        public double? WeightKg { get; set; }

        [Required(ErrorMessage = "Gender is required.")]
        [StringLength(100)]
        public string? Gender { get; set; }

        [Required]
        [DefaultValue(false)]
        public bool IsNeutered { get; set; }

        [StringLength(100)]
        public string? ColourAndMarkings { get; set; }

        [StringLength(15)]
        public string? MicrochipNumber { get; set; }

        [StringLength(100)]
        public string? Allergies { get; set; }

        [StringLength(1000)]
        public string? HandlingNotes { get; set; }
        public string? MedicalNotes { get; set; }

        [StringLength(100)]
        public string? InsuranceProvider { get; set; }
        public string? PolicyNumber { get; set; }

        public int? OwnerId { get; set; }
    }

