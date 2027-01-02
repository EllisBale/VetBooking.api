namespace VetBooking.api.Data;

using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using VetBooking.api.Models;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
 
{
    public DbSet<Owner> Owners => Set<Owner>();
    public DbSet<Pet> Pets => Set<Pet>();
    public DbSet<Vet> Vets => Set<Vet>();
    public DbSet<AppointmentType> AppointmentTypes => Set<AppointmentType>();
    public DbSet<WorkingHours> VetWorkingHours => Set<WorkingHours>();
    public DbSet<Appointment> Appointments => Set<Appointment>();
    public DbSet<VetScheduleOverride> VetScheduleOverrides => Set<VetScheduleOverride>();
    public DbSet<User> Users => Set<User>();


    protected override void OnModelCreating(ModelBuilder modelBuilder)     {
       
        modelBuilder.Entity<Vet>().HasData(
            new Vet { 
                Id = 1, Name = "Test",
                Specialisation = "Surgery",
                Email = "Vet@example.com",
                PhoneNumber = "07700 900000"
            }
            
        );

        modelBuilder.Entity<WorkingHours>().HasData(

            new WorkingHours
            {
                Id = 1,
                VetId = 1,
                DayOfWeek = DayOfWeek.Monday,
                StartTime = new TimeOnly(9, 0),
                EndTime = new TimeOnly(17, 0)
            },
            new WorkingHours
            {
                Id = 2,
                VetId = 1,
                DayOfWeek = DayOfWeek.Tuesday,
                StartTime = new TimeOnly(9, 0),
                EndTime = new TimeOnly(17, 0)
            }
        );

        modelBuilder.Entity<AppointmentType>().HasData(
            new AppointmentType { Id = 1, Name = "Checkup", DurationInMinutes = 30, Price = 50.00m },
            new AppointmentType { Id = 2, Name = "Vaccination", DurationInMinutes = 15, Price = 30.00m },
            new AppointmentType { Id = 3, Name = "Surgery", DurationInMinutes = 120, Price = 500.00m },
            new AppointmentType { Id = 4, Name = "Dental Cleaning", DurationInMinutes = 60, Price = 150.00m },
            new AppointmentType { Id = 5, Name = "Emergency", DurationInMinutes = 45, Price = 200.00m }
        );


        modelBuilder.Entity<Vet>()
            .HasIndex(v => v.Email)
            .IsUnique();

        modelBuilder.Entity<Vet>()
            .HasIndex(v => v.PhoneNumber)
            .IsUnique();

        modelBuilder.Entity<Owner>()
            .HasIndex(o => o.Email)
            .IsUnique();

        modelBuilder.Entity<Owner>()
            .HasIndex(o => o.PhoneNumber);

        modelBuilder.Entity<Appointment>()
        .HasOne(a => a.Owner)
        .WithMany(o => o.Appointments)
        .HasForeignKey(a => a.OwnerId)
        .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Pet>()
            .HasOne(p => p.Owner)
            .WithMany(p => p.Pets)
            .HasForeignKey(p => p.OwnerId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Pet>()
            .HasIndex(p => p.MicrochipNumber)
            .IsUnique()
            .HasFilter("[MicrochipNumber] IS NOT NULL");

        modelBuilder.Entity<Appointment>()
            .HasOne(a => a.Pet)
            .WithMany(p => p.Appointments)
            .HasForeignKey(a => a.PetId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<WorkingHours>()
            .HasOne(wh => wh.Vet)
            .WithMany(v => v.WorkingHours)
            .HasForeignKey(wh => wh.VetId)
            .OnDelete(DeleteBehavior.Cascade);

    }

}

 