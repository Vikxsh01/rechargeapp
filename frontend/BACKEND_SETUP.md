# Backend Integration Setup

## Backend Location
Your backend is located at: `c:\backend file\backend`

## Quick Start

### Option 1: Run Both Together (Recommended)
```bash
npm run start:full
```
This will start both the backend (port 9876) and frontend (port 5173) simultaneously.

### Option 2: Run Separately

#### Start Backend
```bash
cd "c:\backend file\backend"
npm run dev
```

#### Start Frontend (in another terminal)
```bash
npm run dev
```

## Backend API Endpoints

Your backend runs on `http://localhost:9876` with these endpoints:

### User Routes (`/api/user`)
- `POST /api/user/register` - User registration
- `POST /api/user/login` - User login
- `GET /api/user/plans` - Get available plans
- `POST /api/user/recharge` - Perform recharge
- `GET /api/user/:userId/recharge-history` - Get recharge history

### Plan Routes (`/api/plans`)
- `GET /api/plans` - Get all plans
- `GET /api/plans/active` - Get active plans
- `GET /api/plans/:id` - Get plan by ID

### Recharge Routes (`/api/recharges`)
- `GET /api/recharges` - Get all recharges
- `GET /api/recharges/stats` - Get recharge statistics
- `GET /api/recharges/:id` - Get recharge by ID

### Admin Routes (`/api/admin`)
- Admin-specific endpoints (check backend code for details)

## Configuration

### Environment Variables
- Frontend: `.env` file created with `VITE_API_BASE_URL=http://localhost:9876/api`
- Backend: Uses `.env` file at `c:\backend file\backend\.env`

### CORS Setup
CORS has been configured in the backend to allow requests from `http://localhost:5173`

## Connection Status
A backend connection indicator appears in the bottom-right corner of your frontend to show connection status.

## Database
Make sure MongoDB is running on your system as the backend connects to `mongodb://localhost:27017/`

## Troubleshooting

1. **Backend not starting**: Check if MongoDB is running
2. **CORS errors**: Ensure backend CORS is configured for frontend URL
3. **Port conflicts**: Backend uses 9876, frontend uses 5173
4. **Connection failed**: Check if both services are running

## Next Steps
1. Start both services using `npm run start:full`
2. Check the connection indicator in the frontend
3. Test API endpoints through your frontend interface