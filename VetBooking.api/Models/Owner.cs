namespace VetBooking.api.Models;

    public class Owner
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;

        public bool IsActive { get; set; } = true;
        public List<Pet> Pets { get; set; } = new();

        public List<Appointment> Appointments { get; set; } = new();
    }
