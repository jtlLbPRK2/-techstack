using InventoryManager.Services;

var builder = WebApplication.CreateBuilder(args);

// =======================
// Services registrieren
// =======================

// Controller aktivieren
builder.Services.AddControllers();
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy
            .AllowAnyOrigin()
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

// Swagger (API Dokumentation + Test UI)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Dein ProductService (In-Memory "Datenbank")
builder.Services.AddSingleton<ProductService>();

var app = builder.Build();


// =======================
// HTTP Pipeline
// =======================


// Swagger nur im Development-Modus
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

//app.UseHttpsRedirection();
app.UseCors("ReactPolicy");
// Authorization (noch nicht wirklich genutzt, aber Standard)
app.UseAuthorization();

// Controller Endpunkte aktivieren (WICHTIG!)
app.MapControllers();

app.Run();