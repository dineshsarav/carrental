Car Rental Management System
A full-stack web application for managing car rentals with user authentication, booking system, payment processing, and admin dashboard.

🚗 Features
User Features
User Registration & Login - Secure authentication with JWT tokens

Browse Cars - View available cars with images, specifications, and pricing

Book Cars - Select dates and make reservations

Payment Processing - Secure payment simulation with card details

Booking History - Track all bookings with status updates

Responsive Design - Works on desktop and mobile devices

Admin Features
Admin Dashboard - Overview of users, bookings, and revenue

User Management - View all registered users and their details

Booking Management - Monitor all bookings across the system

Statistics - Real-time stats on users, bookings, and revenue

🛠️ Technology Stack
Backend
Spring Boot 3.2.0 - Java framework

Spring Security - Authentication and authorization

Spring Data JPA - Database operations

MySQL - Database

JWT - Token-based authentication

Maven - Dependency management

Frontend
React 18 - UI framework

React Router - Navigation

Axios - HTTP client

CSS3 - Styling

LocalStorage - Client-side data persistence

📋 Prerequisites
Java 17+

Node.js 16+

MySQL 8.0+

Maven 3.6+

npm/yarn

🚀 Installation & Setup
Database Setup
CREATE DATABASE car_rental_db;

Copy

Insert at cursor
sql
Backend Setup
# Clone the repository
git clone <repository-url>
cd car-rental-backend

# Configure database in application.yml
# Update username/password if needed

# Run the application
mvn spring-boot:run

Copy

Insert at cursor
bash
Frontend Setup
cd car-rental-frontend

# Install dependencies
npm install

# Start development server
npm start

Copy

Insert at cursor
bash
🌐 Application URLs
Frontend: http://localhost:3000

Backend API: http://localhost:8080

Admin Login: http://localhost:3000/admin-login

👤 Default Credentials
Admin Access
Email: mailto:admin@carrental.com

Password: admin123

User Access
Any email/password combination works for demo purposes

📁 Project Structure
car-rental-system/
├── car-rental-backend/
│   ├── src/main/java/com/carrental/
│   │   ├── CarRentalApplication.java
│   │   ├── entity/
│   │   ├── repository/
│   │   ├── service/
│   │   ├── controller/
│   │   └── config/
│   └── src/main/resources/
│       └── application.yml
└── car-rental-frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── App.js
    │   └── index.js
    └── package.json

Copy

Insert at cursor
🔧 API Endpoints
Authentication
POST /auth/register - User registration

POST /auth/login - User login

Cars
GET /cars - Get all available cars

GET /cars/{id} - Get car by ID

Bookings
POST /bookings - Create new booking

GET /bookings - Get user bookings

GET /bookings/{id} - Get booking by ID

Admin
GET /admin/users - Get all users

GET /admin/dashboard - Get admin statistics

GET /admin/bookings - Get all bookings

💳 Payment Demo
The payment system is simulated for demo purposes:

Use any card number (e.g., 1234 5678 9012 3456)

Use any expiry date (MM/YY format)

Use any CVV (3 digits)

Use any cardholder name

🎨 Car Inventory
The system includes 20 demo cars across different categories:

Economy: $36-44/day (Hyundai Elantra, Kia Optima, etc.)

Mid-Range: $45-60/day (Toyota Camry, Mazda CX-5, etc.)

Sports: $65/day (Ford Mustang)

Luxury: $68-95/day (BMW X5, Mercedes C-Class, Genesis G90, etc.)

📊 Admin Dashboard Features
User Statistics - Total users, active users, admin count

Booking Analytics - Total bookings, revenue tracking

User Management - View user details, roles, join dates

Booking Oversight - Monitor all bookings with user and car details

🔒 Security Features
JWT Authentication - Secure token-based auth

Password Encryption - BCrypt password hashing

Role-based Access - User and Admin roles

CORS Configuration - Cross-origin request handling

Input Validation - Server-side validation

🚀 Deployment
Backend Deployment
# Build JAR file
mvn clean package

# Run JAR
java -jar target/car-rental-backend-1.0.0.jar

Copy

Insert at cursor
bash
Frontend Deployment
# Build for production
npm run build

# Serve build files with any static server

Copy

Insert at cursor
bash
🤝 Contributing
Fork the repository

Create feature branch (git checkout -b feature/AmazingFeature)

Commit changes (git commit -m 'Add AmazingFeature')

Push to branch (git push origin feature/AmazingFeature)

Open Pull Request

📝 License
This project is licensed under the MIT License.

📞 Support
For support, email mailto:support@carrental.com or create an issue in the repository.
git config core.autocrlf false
git config core.autocrlf false
