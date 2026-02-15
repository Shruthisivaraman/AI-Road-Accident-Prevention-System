# 📁 Project Structure Documentation

## Detailed Directory Layout

```
road-accident-prevention-system/
│
├── 📄 README.md                    # Main project documentation
├── 📄 SETUP.md                     # Installation & setup guide
├── 📄 DEPLOYMENT.md                # Production deployment guide
├── 📄 API_DOCUMENTATION.md         # API reference & endpoints
├── 📄 PROJECT_STRUCTURE.md         # This file
│
├── 📄 package.json                 # Node.js dependencies & scripts
├── 📄 .env.example                 # Environment variables template
│
├── 🐳 Dockerfile                   # Docker container configuration
├── 🐳 docker-compose.yml           # Docker Compose orchestration
│
├── 🔧 quickstart.bat               # Windows quick start script
├── 🔧 quickstart.sh                # Linux/macOS quick start script
│
├── 📂 frontend/                    # Frontend application
│   ├── 📄 index.html               # Main dashboard HTML
│   │   ├── Navbar with navigation
│   │   ├── Hero section
│   │   ├── Statistics cards
│   │   ├── Speed monitor card
│   │   ├── Recent alerts table
│   │   ├── Vehicle history table
│   │   └── Alert modal
│   │
│   ├── 📂 css/
│   │   └── 📄 style.css            # Dashboard styling & animations
│   │       ├── General styles (fonts, colors)
│   │       ├── Navbar styling
│   │       ├── Hero section
│   │       ├── Statistics cards
│   │       ├── Speed monitor display
│   │       ├── Form controls
│   │       ├── Tables & modals
│   │       ├── Responsive design
│   │       └── Animations & effects
│   │
│   └── 📂 js/
│       └── 📄 script.js            # Frontend logic & API calls
│           ├── Constants & config
│           ├── DOM elements
│           ├── Event listeners
│           ├── Speed monitoring
│           ├── Risk prediction
│           ├── Alert system (sound)
│           ├── API calls (fetch)
│           ├── Statistics loading
│           ├── Data visualization
│           ├── Error handling
│           └── Utility functions
│
├── 📂 backend/                     # Backend server
│   ├── 📄 server.js                # Express server & middleware
│   │   ├── App initialization
│   │   ├── CORS configuration
│   │   ├── Body parser middleware
│   │   ├── Static file serving
│   │   ├── Route registration
│   │   ├── Error handling
│   │   ├── Server startup
│   │   └── Health check endpoint
│   │
│   ├── 📂 config/
│   │   └── 📄 db.js                # MongoDB connection
│   │       ├── Connection string
│   │       ├── Mongoose setup
│   │       └── Error handling
│   │
│   ├── 📂 models/
│   │   └── 📄 Vehicle.js           # MongoDB schema & model
│   │       ├── Vehicle schema fields
│   │       ├── Data types & validation
│   │       ├── Indexes for optimization
│   │       ├── Location subdocument
│   │       └── Timestamps
│   │
│   └── 📂 routes/
│       └── 📄 vehicleRoutes.js     # API endpoints
│           ├── Risk prediction logic
│           ├── POST /api/vehicle-speed
│           ├── GET /api/alerts
│           ├── GET /api/history
│           ├── GET /api/statistics
│           ├── GET /api/vehicle/:id
│           ├── Input validation
│           ├── Database operations
│           └── Error responses
│
└── 📂 assets/                      # Static assets
    └── 📂 sounds/
        └── 🔊 alert.mp3            # Alert sound (Web Audio API)
            └── Generated via JavaScript
```

---

## 🔗 Key Files Description

### Frontend

#### `frontend/index.html` (500+ lines)
**Purpose**: Main user interface dashboard
**Sections**:
- Navigation bar with links
- Hero section with project title
- Statistics cards (Total vehicles, Risk counts, Safe percentage)
- Speed monitor panel with slider
- Alert message display
- Speed statistics card
- Recent alerts table
- Vehicle history table
- Alert modal popup
- Footer with server status

#### `frontend/css/style.css` (800+ lines)
**Purpose**: Complete CSS styling
**Sections**:
- Root CSS variables
- General element styling
- Navbar & hero section
- Card animations & hover effects
- Speed display gauge styling
- Risk level badge colors
- Form controls & buttons
- Table styling & hover effects
- Modal & alert styling
- Responsive breakpoints (mobile, tablet)
- Animations & keyframes

#### `frontend/js/script.js` (600+ lines)
**Purpose**: Frontend logic & API communication
**Key Functions**:
- `updateSpeedDisplay()` - Update speed visual
- `sendSpeedData()` - Send to backend API
- `triggerAlert()` - Show alert modal
- `playAlertSound()` - Generate alert tone
- `loadStatistics()` - Fetch stats from API
- `loadAlerts()` - Fetch triggered alerts
- `loadHistory()` - Fetch vehicle history
- Event listeners & initialization

### Backend

#### `backend/server.js` (150+ lines)
**Purpose**: Express server setup
**Features**:
- Express app creation
- Middleware configuration
- Route registration
- Error handling
- Server startup with MongoDB connection
- Health check endpoint
- Static file serving

#### `backend/config/db.js` (30 lines)
**Purpose**: MongoDB connection management
**Functions**:
- `connectDB()` - Establish MongoDB connection
- Connection string handling
- Error handling & logging

#### `backend/models/Vehicle.js` (60 lines)
**Purpose**: Data model for vehicle records
**Fields**:
- vehicleId (String, unique)
- speed (Number, 0-200)
- riskLevel (String: Safe/Moderate/High)
- alertTriggered (Boolean)
- alertMessage (String)
- location (Object with lat/long)
- cameraFeed (String)
- timestamps (Auto)

#### `backend/routes/vehicleRoutes.js` (400+ lines)
**Purpose**: API endpoints implementation
**Endpoints**:
1. `POST /api/vehicle-speed` - Submit & predict
2. `GET /api/alerts` - Get alerts
3. `GET /api/history` - Get history
4. `GET /api/statistics` - Get stats
5. `GET /api/vehicle/:id` - Get vehicle data

**AI Logic**:
```
Speed < 40 → Safe
40 ≤ Speed ≤ 60 → Moderate
Speed > 60 → High (Alert)
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERFACE                            │
│  (index.html, script.js, style.css)                         │
│                                                              │
│  • Speed Slider (0-200 km/h)                               │
│  • Send Button                                              │
│  • Display Risk Level                                       │
└────────────────┬────────────────────────────────────────────┘
                 │ HTTP POST /api/vehicle-speed
                 │ { vehicleId, speed, location }
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                    EXPRESS SERVER                            │
│  (backend/server.js, backend/routes/vehicleRoutes.js)      │
│                                                              │
│  • Receive speed data                                       │
│  • Validate input                                           │
│  ▼                                                           │
│  AI RISK PREDICTION ENGINE                                  │
│  if (speed < 40) → Safe                                     │
│  else if (speed ≤ 60) → Moderate                            │
│  else → High Risk + Alert                                   │
│  ▼                                                           │
│  • Save to database                                         │
│  • Generate response                                        │
└────────────────┬────────────────────────────────────────────┘
                 │ JSON response
                 │ { riskLevel, alertTriggered, playAlert }
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                   BROWSER RESPONSE                           │
│  (JavaScript processes response)                            │
│                                                              │
│  • Update speed display                                     │
│  • Change badge color                                       │
│  if (alertTriggered) {                                      │
│    • Play alert sound (1000Hz × 3)                          │
│    • Show modal popup                                       │
│    • Add to alerts table                                    │
│  }                                                           │
└────────────────┬────────────────────────────────────────────┘
                 │ Data saved in MongoDB
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                    MONGODB DATABASE                          │
│  (backend/models/Vehicle.js)                                │
│                                                              │
│  Collections:                                               │
│  • vehicles (stores all vehicle records)                    │
│  • indexes (timestamp, riskLevel, alertTriggered)           │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 API Request/Response Cycle

### Request
```
Client (Browser) 
  ↓
POST /api/vehicle-speed
  ↓
Express Server (server.js)
  ↓
Route Handler (vehicleRoutes.js)
  ↓
Validate Input
  ↓
Risk Prediction Engine
  ↓
MongoDB Save (Vehicle.js)
  ↓
Return JSON Response
  ↓
Client (Update UI)
```

---

## 📦 Dependencies

### Runtime Dependencies (package.json)
```json
{
  "express": "^4.18.2",      // Web framework
  "mongoose": "^7.0.0",      // MongoDB ODM
  "cors": "^2.8.5",          // CORS middleware
  "dotenv": "^16.0.3",       // Environment variables
  "body-parser": "^1.20.2"   // Body parsing
}
```

### Development Dependencies
```json
{
  "nodemon": "^2.0.20"       // Auto-restart on changes
}
```

### Frontend (via CDN)
```
Bootstrap 5.3.0    - UI Framework
Font Awesome 6.4   - Icons
```

---

## 🔐 Security Architecture

```
User Input
  ↓
CORS Check
  ↓
Body Parser (sanitize)
  ↓
Input Validation
  ↓
Mongoose Schema Validation
  ↓
Database Operation
  ↓
Error Handling
  ↓
Response
```

---

## ⚡ Performance Optimization

### Database
- Indexes on: timestamp, riskLevel, alertTriggered
- Pagination for large datasets
- Aggregation for statistics

### Frontend
- Vanilla JS (no heavy frameworks)
- CSS animations (GPU accelerated)
- Auto-refresh every 5 seconds

### Server
- Compression middleware
- CORS enabled
- Static file caching

---

## 🧪 Testing Structure

### API Testing
- Postman collection (examples in API_DOCUMENTATION.md)
- cURL examples for each endpoint
- Manual testing via dashboard

### Frontend Testing
- Browser console (F12)
- Network tab for API calls
- Responsive design testing

### Database Testing
- MongoDB compass queries
- Data validation checks
- Backup/restore procedures

---

## 📈 Scalability Features

### Horizontal Scaling
- Stateless Express server
- Shared MongoDB database
- Load balancer ready

### Vertical Scaling
- Database indexing
- API pagination
- Query optimization

### Caching Strategy
- Client-side auto-refresh
- API response caching
- Static asset caching

---

## 🚀 Deployment Files

### Docker
- `Dockerfile` - Container image
- `docker-compose.yml` - Orchestration

### Scripts
- `quickstart.bat` - Windows startup
- `quickstart.sh` - Linux/macOS startup

### Configuration
- `.env.example` - Environment template
- `DEPLOYMENT.md` - Deployment guide

---

## 📝 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Project overview & features |
| SETUP.md | Installation & quick start |
| API_DOCUMENTATION.md | API reference |
| DEPLOYMENT.md | Production deployment |
| PROJECT_STRUCTURE.md | This file |

---

**Total Lines of Code**: ~2,500+ lines
**Languages**: JavaScript (Node.js), HTML5, CSS3, MongoDB Query Language
**Architecture**: REST API + MVC Pattern
**Database**: MongoDB (NoSQL)
**Status**: Production Ready ✅

---

For questions or clarifications, refer to the main [README.md](README.md) file.
