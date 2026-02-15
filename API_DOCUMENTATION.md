# 🔌 API Documentation
## AI Road Accident Prevention System - API Reference

---

## Base URL
```
http://localhost:5000
```

---

## 📡 API Endpoints

### 1. Health Check
Check if server is running and healthy.

**Endpoint**
```
GET /api/health
```

**Response**
```json
{
  "success": true,
  "message": "✅ Server is running",
  "timestamp": "2024-02-15T10:30:00.000Z",
  "environment": "development"
}
```

---

### 2. Submit Vehicle Speed Data
Send vehicle speed from traffic camera feed and receive risk prediction.

**Endpoint**
```
POST /api/vehicle-speed
```

**Request Headers**
```
Content-Type: application/json
```

**Request Body**
```json
{
  "vehicleId": "VH001",           // Required: Unique vehicle identifier
  "speed": 75,                     // Required: Speed in km/h (0-200)
  "location": {                    // Optional: Vehicle location
    "latitude": 28.7041,
    "longitude": 77.1025,
    "signal": "Signal-001"        // Traffic signal identifier
  },
  "cameraFeed": "Camera-001"       // Optional: Camera source ID
}
```

**Response (Success)**
```json
{
  "success": true,
  "message": "Vehicle data received and processed",
  "data": {
    "vehicleId": "VH001",
    "speed": 75,
    "riskLevel": "High",           // Safe | Moderate | High
    "alertTriggered": true,
    "alertMessage": "🚨 ALERT: High-speed detected! Risk of accident",
    "timestamp": "2024-02-15T10:30:00.000Z",
    "playAlert": true              // Whether to play alert on frontend
  }
}
```

**Risk Level Rules**
```
Speed < 40 km/h          → Safe
40 ≤ Speed ≤ 60 km/h     → Moderate
Speed > 60 km/h          → High (Alert triggered)
```

**cURL Example**
```bash
curl -X POST http://localhost:5000/api/vehicle-speed \
  -H "Content-Type: application/json" \
  -d '{
    "vehicleId": "VH001",
    "speed": 75,
    "location": {
      "latitude": 28.7041,
      "longitude": 77.1025,
      "signal": "Signal-001"
    },
    "cameraFeed": "Camera-001"
  }'
```

**JavaScript Fetch Example**
```javascript
const response = await fetch('http://localhost:5000/api/vehicle-speed', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    vehicleId: 'VH001',
    speed: 75,
    location: {
      latitude: 28.7041,
      longitude: 77.1025
    }
  })
});

const data = await response.json();
console.log(data);
```

**Error Response**
```json
{
  "success": false,
  "error": "vehicleId and speed are required fields"
}
```

**HTTP Status Codes**
- `201 Created` - Successfully processed
- `400 Bad Request` - Missing required fields or invalid speed
- `500 Internal Server Error` - Database error

---

### 3. Get All Triggered Alerts
Retrieve vehicles that triggered high-risk alerts.

**Endpoint**
```
GET /api/alerts
```

**Query Parameters**
None

**Response**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "vehicleId": "VH001",
      "speed": 75,
      "riskLevel": "High",
      "alertTriggered": true,
      "alertMessage": "🚨 ALERT: High-speed detected!",
      "timestamp": "2024-02-15T10:30:00.000Z",
      "createdAt": "2024-02-15T10:30:00.000Z"
    },
    {
      "vehicleId": "VH002",
      "speed": 82,
      "riskLevel": "High",
      "alertTriggered": true,
      "alertMessage": "🚨 ALERT: High-speed detected!",
      "timestamp": "2024-02-15T10:29:00.000Z"
    }
  ]
}
```

**cURL Example**
```bash
curl http://localhost:5000/api/alerts
```

**Sorting**: Results are sorted by timestamp (newest first), limited to 50 records.

---

### 4. Get Vehicle History
Retrieve historical vehicle data with pagination support.

**Endpoint**
```
GET /api/history
```

**Query Parameters**
```
limit  (int)  - Records per page (default: 100)
skip   (int)  - Skip N records (default: 0)
```

**Example Queries**
```
/api/history?limit=20&skip=0      // First 20 records
/api/history?limit=20&skip=20     // Next 20 records
/api/history?limit=100            // Up to 100 records
```

**Response**
```json
{
  "success": true,
  "totalCount": 150,
  "returnedCount": 20,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "vehicleId": "VH001",
      "speed": 35,
      "riskLevel": "Safe",
      "alertTriggered": false,
      "timestamp": "2024-02-15T10:35:00.000Z"
    },
    {
      "vehicleId": "VH002",
      "speed": 50,
      "riskLevel": "Moderate",
      "alertTriggered": false,
      "timestamp": "2024-02-15T10:34:00.000Z"
    },
    {
      "vehicleId": "VH003",
      "speed": 85,
      "riskLevel": "High",
      "alertTriggered": true,
      "timestamp": "2024-02-15T10:33:00.000Z"
    }
  ]
}
```

**cURL Example**
```bash
curl "http://localhost:5000/api/history?limit=50&skip=0"
```

---

### 5. Get Real-Time Statistics
Retrieve aggregated traffic monitoring statistics.

**Endpoint**
```
GET /api/statistics
```

**Response**
```json
{
  "success": true,
  "statistics": {
    "totalVehicles": 150,
    "alertedVehicles": 42,
    "highRiskVehicles": 42,
    "safePercentage": "72.00%",
    "speedStats": {
      "averageSpeed": 48.5,
      "maxSpeed": 120,
      "minSpeed": 5
    },
    "recentAlerts": [
      {
        "vehicleId": "VH001",
        "speed": 95,
        "riskLevel": "High",
        "alertMessage": "🚨 ALERT: High-speed detected!",
        "timestamp": "2024-02-15T10:30:00.000Z"
      }
    ]
  }
}
```

**Key Metrics**
- `totalVehicles`: Total vehicles detected
- `alertedVehicles`: Vehicles that triggered alerts
- `highRiskVehicles`: Vehicles in high-risk category
- `safePercentage`: Percentage of safe vehicles
- `averageSpeed`: Mean speed across all vehicles
- `maxSpeed`: Highest recorded speed
- `minSpeed`: Lowest recorded speed

**cURL Example**
```bash
curl http://localhost:5000/api/statistics
```

---

### 6. Get Specific Vehicle Data
Retrieve latest data for a specific vehicle.

**Endpoint**
```
GET /api/vehicle/:vehicleId
```

**Path Parameters**
```
vehicleId (string) - Vehicle identifier (e.g., VH001)
```

**Response (Found)**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "vehicleId": "VH001",
    "speed": 75,
    "riskLevel": "High",
    "alertTriggered": true,
    "alertMessage": "🚨 ALERT: High-speed detected!",
    "location": {
      "latitude": 28.7041,
      "longitude": 77.1025,
      "signal": "Signal-001"
    },
    "cameraFeed": "Camera-001",
    "timestamp": "2024-02-15T10:30:00.000Z",
    "createdAt": "2024-02-15T10:30:00.000Z",
    "updatedAt": "2024-02-15T10:30:00.000Z"
  }
}
```

**Response (Not Found)**
```json
{
  "success": false,
  "error": "Vehicle not found"
}
```

**cURL Example**
```bash
curl http://localhost:5000/api/vehicle/VH001
```

---

## 🔄 Request/Response Flow

### Complete Flow Example

**1. Frontend sends speed data:**
```json
POST /api/vehicle-speed
{
  "vehicleId": "VH001",
  "speed": 75
}
```

**2. Server processes and predicts:**
```
Speed 75 km/h > 60 km/h → HIGH RISK → alertTriggered = true
```

**3. Server responds:**
```json
{
  "success": true,
  "data": {
    "vehicleId": "VH001",
    "speed": 75,
    "riskLevel": "High",
    "alertTriggered": true,
    "playAlert": true
  }
}
```

**4. Frontend executes:**
```javascript
- Update speed display
- Change badge to red "🚨 High Risk"
- Play alert sound (1000Hz × 3)
- Show modal popup
- Refresh alerts table
```

**5. Data persisted in MongoDB:**
```json
{
  "vehicleId": "VH001",
  "speed": 75,
  "riskLevel": "High",
  "alertTriggered": true,
  "timestamp": "2024-02-15T10:30:00.000Z"
}
```

---

## 📋 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "vehicleId and speed are required fields"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Vehicle not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Failed to process vehicle data",
  "details": "MongoDB connection failed"
}
```

---

## 🔐 Data Validation

### Speed Field Validation
- **Type**: Number
- **Range**: 0-200 km/h
- **Required**: Yes
- **Default**: None

### Vehicle ID Validation
- **Type**: String
- **Length**: 1-100 characters
- **Unique**: Yes (per entry timestamp)
- **Required**: Yes

### Location Validation
- **Type**: Object (optional)
- **Required**: No
- **Fields**: latitude, longitude, signal

---

## ⚡ Performance Guidelines

### Response Times
- Health Check: < 50ms
- Vehicle Speed API: < 100ms
- Alerts API: < 150ms
- Statistics API: < 200ms
- History API: < 250ms (depends on limit)

### Rate Limiting (Recommended for Production)
- 1000 requests per minute per IP
- Implement exponential backoff for retries

### Database Indexes (Optimized)
```javascript
- timestamp (descending)
- riskLevel (ascending)
- alertTriggered (boolean)
- vehicleId (ascending)
```

---

## 🧪 Testing with Postman

1. **Import Collection**: Use the API examples above
2. **Set Variables**:
   - `baseUrl`: http://localhost:5000
   - `vehicleId`: VH001

3. **Create Requests**:
   - Test POST /api/vehicle-speed with different speeds
   - Test GET /api/alerts
   - Test GET /api/statistics
   - Test GET /api/history?limit=20

4. **Verify Responses**: Check status codes and data

---

## 📚 Additional Resources

- **[README.md](README.md)** - Project overview
- **[SETUP.md](SETUP.md)** - Installation guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment

---

**API Version**: 1.0.0
**Last Updated**: February 2026
**Status**: Production Ready ✅
