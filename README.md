# Eventify - University Club Event Management Platform

A modern web application for managing university club events, built with HTML, CSS (Tailwind), JavaScript, and Firebase.

## Features

- User authentication and authorization
- Event creation and management
- Real-time event registration
- Admin dashboard with analytics
- Responsive design with modern UI
- Firebase Firestore for data storage
- Firebase Authentication for user management

## Tech Stack

- **Frontend**: HTML5, CSS3 (Tailwind CSS), Vanilla JavaScript
- **Backend**: Firebase Firestore, Firebase Authentication
- **Hosting**: Firebase Hosting
- **Styling**: Tailwind CSS with custom design system

## Project Structure

```
Eventify-master/
├── index.html              # Landing page
├── auth-new.html           # Authentication page
├── dashboard.html          # User dashboard
├── admin-dashboard.html    # Admin dashboard
├── events.html             # Events listing page
├── create-event.html       # Event creation form
├── edit-event.html         # Event editing form
├── event.html              # Individual event page
├── profile.html            # User profile page
├── js/                     # JavaScript files
│   ├── firebase-init.js    # Firebase configuration
│   ├── auth.js             # Authentication logic
│   ├── db.js               # Database operations
│   └── pages/              # Page-specific scripts
├── styles/                 # CSS files
│   ├── tailwind.css        # Tailwind CSS
│   └── output.css          # Compiled CSS
├── functions/              # Firebase Cloud Functions
├── firebase.json           # Firebase configuration
├── firestore.rules         # Firestore security rules
└── firestore.indexes.json  # Firestore indexes
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- Firebase CLI
- Modern web browser

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Eventify-master
   ```

2. Install Firebase CLI globally:
   ```bash
   npm install -g firebase-tools
   ```

3. Login to Firebase:
   ```bash
   firebase login
   ```

4. Initialize Firebase project:
   ```bash
   firebase use --add
   ```

5. Install dependencies (if any):
   ```bash
   npm install
   ```

### Firebase Configuration

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication with Email/Password provider
3. Create a Firestore database
4. Update the Firebase configuration in `js/firebase-init.js` with your project details

### Running the Application

1. Start Firebase hosting locally:
   ```bash
   firebase serve --only hosting
   ```

2. Open your browser and navigate to `http://localhost:5000`

3. For production deployment:
   ```bash
   firebase deploy
   ```

## Features Overview

### Authentication
- User registration and login
- Email/password authentication
- User profile management

### Event Management
- Create, edit, and delete events
- Event categories and tags
- Date and time scheduling
- Location and capacity management

### Admin Dashboard
- Real-time analytics
- Event statistics
- User management
- Attendee tracking

### User Dashboard
- View registered events
- Event recommendations
- Profile customization

## Database Schema

### Collections

- **users**: User profiles and preferences
- **events**: Event information and metadata
- **registrations**: User event registrations (subcollection under users)

### Security Rules

Firestore security rules are configured to ensure:
- Users can only read/write their own data
- Event creators can manage their events
- Public read access to published events

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the GitHub repository.

## Acknowledgments

- Built with Firebase
- Styled with Tailwind CSS
- Icons from Heroicons
