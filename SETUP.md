# Road Accident Prevention System - Setup & Deployment Guide

## 📋 Prerequisites

Before starting, ensure you have installed:
- **Node.js** (v14 or higher): https://nodejs.org/
- **MongoDB** (Local or Atlas account): https://www.mongodb.com/
- **Git** (Optional): https://git-scm.com/

## 🚀 Quick Start Guide

### Step 1: Install Dependencies

```bash
cd "c:\Users\Home\Desktop\Ideabox"
npm install
```

### Step 2: MongoDB Setup

#### Option A: Local MongoDB
1. Download and install MongoDB Community Edition
2. Start MongoDB service
3. Default connection: `mongodb://localhost:27017/road-accident-db`

#### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update in `backend/config/db.js` or set `MONGODB_URI` environment variable

### Step 3: Start the Server

```bash
npm start
```

The server will start at: **http://localhost:5000**

### Step 4: Access the Dashboard

Open your browser and navigate to:
```
http://localhost:5000/
```

## 🌐 API Endpoints

### 1. Send Vehicle Speed Data
**POST** `/api/vehicle-speed`

```json
{
  "vehicleId": "VH001",
  "speed": 75,
  "location": {
    "latitude": 28.7041,
    "longitude": 77.1025,
    "signal": "Signal-001"
  },
  "cameraFeed": "Camera-001"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Vehicle data received and processed",
  "data": {
    "vehicleId": "VH001",
    "speed": 75,
    "riskLevel": "High",
    "alertTriggered": true,
    "alertMessage": "🚨 ALERT: High-speed detected!",
    "timestamp": "2024-02-15T10:30:00.000Z",
    "playAlert": true
  }
}
```

### 2. Get All Alerts
**GET** `/api/alerts`

Returns all vehicles that triggered high-risk alerts.

### 3. Get Vehicle History
**GET** `/api/history?limit=100&skip=0`

Fetch historical vehicle data with pagination.

### 4. Get Statistics
**GET** `/api/statistics`

Returns real-time traffic monitoring statistics:
- Total vehicles detected
- Alerted vehicles count
- High-risk vehicles
- Speed statistics (avg, min, max)
- Recent alerts

### 5. Get Specific Vehicle
**GET** `/api/vehicle/:vehicleId`

Fetch data for a specific vehicle by ID.

## 🤖 AI Risk Prediction Logic

The system uses a **rule-based risk prediction engine**:

```javascript
IF speed < 40 km/h      → Risk Level: SAFE ✅
IF 40 ≤ speed ≤ 60      → Risk Level: MODERATE ⚠️
IF speed > 60           → Risk Level: HIGH 🚨 (Trigger Alert)
```

## 🔊 Alert System

When high-risk speed is detected:
1. **Sound Alert**: Plays a 1000Hz beep (3 repetitions)
2. **Visual Alert**: Modal popup with vehicle details
3. **Dashboard Alert**: Added to "Recent Alerts" table
4. **Database**: Recorded with `alertTriggered: true`

## 📁 Project Structure

```
project-root/
├── frontend/
│   ├── index.html          (Main dashboard)
│   ├── demo.html           (Demo/simulation page)
│   ├── css/
│   │   └── style.css       (Dashboard styles)
│   └── js/
│       └── script.js       (Frontend logic & API calls)
│
├── backend/
│   ├── server.js           (Express server)
│   ├── routes/
│   │   └── vehicleRoutes.js (API endpoints)
│   ├── models/
│   │   └── Vehicle.js      (MongoDB schema)
│   └── config/
│       └── db.js           (Database connection)
│
├── assets/
│   └── sounds/
│       └── alert.mp3       (Alert sound)
│
├── package.json            (Dependencies)
├── SETUP.md               (This file)
├── README.md              (Project overview)
└── .env (optional)        (Environment variables)
```

## 🔧 Configuration

### Environment Variables (.env)

Create a `.env` file in the project root:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/road-accident-db
```

## 🧪 Testing the System

### Method 1: Using Dashboard UI
1. Open http://localhost:5000/
2. Move the speed slider
3. Click "Send Speed Data to Server"
4. Observe risk level change and alerts

### Method 2: Using cURL

```bash
# Send speed data
curl -X POST http://localhost:5000/api/vehicle-speed \
  -H "Content-Type: application/json" \
  -d '{"vehicleId":"VH001","speed":75}'

# Get alerts
curl http://localhost:5000/api/alerts

# Get statistics
curl http://localhost:5000/api/statistics

# Get history
curl http://localhost:5000/api/history?limit=20
```

### Method 3: Using Postman
1. Download Postman: https://www.postman.com/
2. Import endpoints from API section
3. Test each endpoint

## 📊 Dashboard Features

### Live Speed Monitor
- Real-time speed slider (0-200 km/h)
- Vehicle ID input
- Risk level indicator with color coding
- Alert message display
- Send data button

### Statistics Cards
- Total vehicles detected
- Moderate risk count
- High-risk alerts count
- Safe percentage

### Speed Statistics
- Average speed across vehicles
- Maximum detected speed
- Minimum detected speed
- Speed threshold rules display

### Recent Alerts Table
- Vehicle IDs of high-risk detections
- Speed in km/h
- Risk level badge
- Alert message details
- Timestamp

### Vehicle History Table
- Complete history of all vehicles
- Speed, risk level, alert status
- Pagination support
- Sorted by most recent first

## 🚀 Deployment

### Deploy to Heroku

```bash
# 1. Create Heroku account
# 2. Install Heroku CLI
# 3. Login
heroku login

# 4. Create app
heroku create your-app-name

# 5. Set MongoDB URI
heroku config:set MONGODB_URI=your_mongodb_atlas_uri

# 6. Deploy
git push heroku main
```

### Deploy to AWS/DigitalOcean

1. Set up server with Node.js
2. Copy project files
3. Run `npm install`
4. Configure MongoDB connection
5. Start with PM2 or Forever

## 🔮 Future Enhancements

- [ ] Real CCTV feed integration
- [ ] Computer vision for speed detection
- [ ] Helmet detection using ML
- [ ] Send alerts to traffic control room
- [ ] Auto-challan generation for violations
- [ ] Real-time map view
- [ ] SMS/Email notifications
- [ ] ML-based predictive analytics
- [ ] Mobile app (React Native)
- [ ] Multi-signal coordination

## 🐛 Troubleshooting

### Issue: MongoDB Connection Error
**Solution**: Ensure MongoDB is running and connection string is correct

### Issue: Server won't start on port 5000
**Solution**: Change PORT in .env or kill process using port 5000

### Issue: API calls return 500 error
**Solution**: Check console logs and MongoDB connection

### Issue: Alert sound not playing
**Solution**: Browser may require user interaction; click on page first

## 📞 Support

For issues or questions:
1. Check console logs with F12
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check network tab for API errors

## 📄 License

MIT License - Free to use for educational and commercial purposes.

---

**Happy Accident Prevention! 🚨✅**
