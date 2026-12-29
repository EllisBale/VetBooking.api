using System.ComponentModel.DataAnnotations;

namespace VetBooking.api.Dtos;

    public class CreateVetScheduleOverrideRequest
    {
        [Required]
        public int VetId { get; set; }

        public bool IsAvailable { get; set; }

        [Required]
        public DateOnly Date { get; set; }

        public TimeOnly? StartTime { get; set; }

        public TimeOnly? EndTime { get; set; }

        [StringLength(200)]
        public string? Reason { get; set; } = null!;
    }

