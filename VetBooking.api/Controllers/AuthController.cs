using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using VetBooking.api.Data;
using VetBooking.api.Dtos;
using VetBooking.api.Models;

namespace VetBooking.api.Controllers
{
    [Route("/api/[controller]")]
    [ApiController]

    public class AuthController(AppDbContext context, IConfiguration conf) : ControllerBase
    {

        [HttpPost("register")]
        public async Task<ActionResult> Register (UserDto req)
        {
            if (await context.Users.AnyAsync(u => u.Username == req.Username))
            {
                return BadRequest("Username already exists.");
            }

            var user = new User
            {
                Username = req.Username,
            };

            var passwordHasher = new PasswordHasher<User>().HashPassword(user, req.Password);

            user.PasswordHash = passwordHasher;

            context.Users.Add(user);
            await context.SaveChangesAsync();

            return Ok(new { user.Id, user.Username });
        }


        [HttpPost("login")]
        public async Task<ActionResult> Login(UserDto req)
        {
            var user = await context.Users.FirstOrDefaultAsync(u => u.Username == req.Username);


            if (user is null)
            {
                return BadRequest("Invalid Username or Password.");
            }

            var result = new PasswordHasher<User>().VerifyHashedPassword(user, user.PasswordHash, req.Password);
            if (result == PasswordVerificationResult.Failed)
            {
                return BadRequest("Invalid Username or Password.");
            }

            string token = CreateToken(user);

            return Ok(new { token });
        }

        private string CreateToken(User user)
        {
            var claims = new List<Claim>
            {
                new (ClaimTypes.NameIdentifier, user.Id.ToString()),
                new (ClaimTypes.Name, user.Username)
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(conf["JWT_KEY"]!));

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: conf["JWT_ISSUER"],
                audience: conf["JWT_AUDIENCE"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }


       }

}
