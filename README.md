# 🎒 Travel App - MERN Stack Mobile Travel Management

A full-stack travel management application built with MERN (MongoDB, Express, React, Node.js) that allows users to track trips, expenses, itineraries, places visited, and upload documents/photos.

## ✨ Features

- 🔐 **User Authentication** - Secure JWT-based login/registration
- 🗺️ **Trip Management** - Create, view, edit, and delete trips
- 💰 **Expense Tracking** - Track expenses for each trip
- 📅 **Itinerary Planning** - Add daily itinerary items
- 📍 **Places Visited** - Record places you've visited during trips
- 📸 **Media Uploads** - Upload photos and documents (Cloudinary integration)
- 📱 **PWA Support** - Installable on mobile devices
- 🌙 **Dark Mode** - Light/dark theme support
- 📊 **Trip Analytics** - View trip statistics and summaries

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Cloudinary** - Image/document storage
- **Multer** - File upload handling

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **Context API** - State management
- **PWA** - Progressive Web App support

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn
- Cloudinary account (optional, for media uploads)

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/tejagadugreat/travelappfinal.git
cd travelappfinal
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/travel_app
JWT_SECRET=your_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm start
```

The app will open at `http://localhost:3000`

## 📱 Mobile Installation

This app is a Progressive Web App (PWA) and can be installed on mobile devices.

### Android (Chrome)
1. Open the app in Chrome browser
2. Tap menu (⋮) → "Add to Home screen" or "Install app"
3. Confirm installation

### iOS (Safari)
1. Open the app in Safari browser
2. Tap Share button → "Add to Home Screen"
3. Tap "Add"

See [MOBILE_INSTALL_GUIDE.md](./MOBILE_INSTALL_GUIDE.md) for detailed instructions.

## 🌐 Deployment

### Backend Deployment (Render/Railway)
1. Push code to GitHub
2. Connect repository to Render/Railway
3. Set environment variables
4. Deploy

### Frontend Deployment (Netlify/Vercel)
1. Build the app: `npm run build`
2. Deploy the `build` folder
3. Set `REACT_APP_API_URL` to your backend URL
4. Redeploy

## 📁 Project Structure

```
travelappfinal/
├── backend/
│   ├── src/
│   │   ├── config/       # Database configuration
│   │   ├── controllers/  # Route controllers
│   │   ├── middleware/   # Auth & error middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   └── utils/         # Utility functions
│   ├── uploads/           # Local file uploads
│   ├── server.js          # Entry point
│   └── package.json
├── frontend/
│   ├── public/            # Static files
│   ├── src/
│   │   ├── api/           # API client functions
│   │   ├── components/    # React components
│   │   ├── context/       # Context providers
│   │   ├── pages/         # Page components
│   │   └── App.js         # Main app component
│   └── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Trips
- `GET /api/trips` - Get all trips
- `POST /api/trips` - Create trip
- `GET /api/trips/:id` - Get trip details
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Expenses
- `GET /api/expenses/trip/:tripId` - Get trip expenses
- `POST /api/expenses` - Create expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Itinerary
- `GET /api/itinerary/trip/:tripId` - Get trip itinerary
- `POST /api/itinerary` - Create itinerary item
- `PUT /api/itinerary/:id` - Update itinerary item
- `DELETE /api/itinerary/:id` - Delete itinerary item

### Places
- `GET /api/places/trip/:tripId` - Get trip places
- `POST /api/places` - Create place
- `PUT /api/places/:id` - Update place
- `DELETE /api/places/:id` - Delete place

### Media
- `GET /api/media/trip/:tripId` - Get trip media
- `POST /api/media` - Upload media
- `DELETE /api/media/:id` - Delete media

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**tejagadugreat**

- GitHub: [@tejagadugreat](https://github.com/tejagadugreat)

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the database
- Cloudinary for media storage
- All open-source contributors

---

Made with ❤️ using MERN Stack

