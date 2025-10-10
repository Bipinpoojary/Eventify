# Eventify - Online Ticket Booking Website

A full-stack web application for online event ticket booking built with Angular 20 and Spring Boot 3.5.5.

## 🚀 Features

### User Features
- **User Authentication**: Login and registration system
- **Event Browsing**: Browse and search events with advanced filtering
- **Event Details**: Detailed event information with venue details
- **Ticket Booking**: Book tickets for events
- **User Dashboard**: View booking history and upcoming events
- **Payment Integration**: Secure payment processing
- **Responsive Design**: Mobile-first responsive design

### Admin Features
- **Admin Dashboard**: Comprehensive admin panel
- **Event Management**: Create, update, and manage events
- **Venue Management**: Manage event venues
- **User Management**: Manage user accounts
- **Booking Management**: View and manage all bookings
- **Payment Management**: Track payment transactions

## 🛠️ Technology Stack

### Frontend (Angular)
- **Angular 20**: Latest Angular framework
- **TypeScript**: Type-safe JavaScript
- **RxJS**: Reactive programming
- **HTML5 & CSS3**: Modern web standards
- **Responsive Design**: Mobile-first approach

### Backend (Spring Boot)
- **Spring Boot 3.5.5**: Java framework
- **Spring Security**: Authentication and authorization
- **Spring Data JPA**: Database operations
- **MySQL**: Database
- **Lombok**: Boilerplate code reduction
- **Swagger/OpenAPI**: API documentation

## 📁 Project Structure

```
Fullstack-Eventify/
├── angularapp/                 # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── admin/          # Admin components
│   │   │   ├── user/           # User components
│   │   │   ├── model/          # TypeScript interfaces
│   │   │   ├── service/        # API services
│   │   │   └── ...
│   │   └── ...
│   └── package.json
├── springapp/                  # Spring Boot Backend
│   ├── src/main/java/com/example/springapp/
│   │   ├── controller/         # REST controllers
│   │   ├── model/             # JPA entities
│   │   ├── repository/        # Data repositories
│   │   ├── service/           # Business logic
│   │   └── config/            # Configuration
│   └── pom.xml
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **Angular CLI** (v20 or higher)
- **Java** (v21 or higher)
- **Maven** (v3.6 or higher)
- **MySQL** (v8.0 or higher)

### Backend Setup (Spring Boot)

1. **Navigate to the Spring Boot directory:**
   ```bash
   cd springapp
   ```

2. **Configure Database:**
   - Create a MySQL database named `eventify`
   - Update `src/main/resources/application.properties` with your database credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/eventify
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. **Run the Spring Boot application:**
   ```bash
   ./mvnw spring-boot:run
   ```
   Or on Windows:
   ```bash
   mvnw.cmd spring-boot:run
   ```

4. **Access the API:**
   - API Base URL: `http://localhost:8080/api`
   - Swagger UI: `http://localhost:8080/swagger-ui.html`

### Frontend Setup (Angular)

1. **Navigate to the Angular directory:**
   ```bash
   cd angularapp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   Or:
   ```bash
   ng serve
   ```

4. **Access the application:**
   - Frontend URL: `http://localhost:4200`

## 📊 Database Schema

### Core Entities
- **User**: User accounts and profiles
- **Event**: Event information and details
- **Venue**: Event venues and locations
- **Ticket**: Ticket types and pricing
- **Booking**: User bookings and reservations
- **Payment**: Payment transactions

### Key Relationships
- User → Bookings (One-to-Many)
- Event → Bookings (One-to-Many)
- Event → Venue (Many-to-One)
- Event → Tickets (One-to-Many)
- Booking → Payment (One-to-One)

## 🔧 API Endpoints

### User Management
- `GET /api/users/amal/kamal` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Event Management
- `GET /api/events/amal/kamal` - Get all events
- `GET /api/events/{id}` - Get event by ID
- `GET /api/events/upcoming` - Get upcoming events
- `POST /api/events` - Create new event
- `PUT /api/events/{id}` - Update event
- `DELETE /api/events/{id}` - Delete event

### Booking Management
- `GET /api/bookings/amal/kamal` - Get all bookings
- `GET /api/bookings/user/{userId}` - Get user bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/{id}` - Update booking

## 🎨 Features Overview

### User Interface
- **Landing Page**: Featured events and venue gallery
- **Event Search**: Advanced filtering and search
- **Event Details**: Comprehensive event information
- **User Dashboard**: Personal booking management
- **Responsive Design**: Works on all devices

### Admin Interface
- **Dashboard**: Overview of system statistics
- **Event Management**: Full CRUD operations
- **User Management**: User account administration
- **Booking Management**: Booking oversight
- **Analytics**: System performance metrics

## 🔐 Security Features

- **CORS Configuration**: Cross-origin resource sharing
- **Input Validation**: Server-side validation
- **SQL Injection Protection**: JPA parameterized queries
- **XSS Protection**: Angular sanitization
- **Authentication**: User session management

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file:
   ```bash
   ./mvnw clean package
   ```

2. Run the JAR file:
   ```bash
   java -jar target/springapp-0.0.1-SNAPSHOT.jar
   ```

### Frontend Deployment
1. Build for production:
   ```bash
   ng build --prod
   ```

2. Deploy the `dist/` folder to your web server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team

## 🔄 Version History

- **v1.0.0**: Initial release with basic functionality
- **v1.1.0**: Added user authentication
- **v1.2.0**: Enhanced admin features
- **v1.3.0**: Improved UI/UX and responsive design

---

**Eventify** - Your one-stop solution for online event ticket booking! 🎫✨
