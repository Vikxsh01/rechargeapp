# MongoDB Integration Setup

## ✅ Your Backend is Ready for MongoDB!

### Database Configuration
- **Database Name**: `mobile_recharge`
- **Connection String**: `mongodb://localhost:27017/mobile_recharge`
- **Models**: User, Plan, Recharge

### 🚀 Quick Setup Steps

1. **Make sure MongoDB is running on your system**
   ```bash
   # Start MongoDB service (Windows)
   net start MongoDB
   ```

2. **Test database connection**
   ```bash
   npm run backend:test
   ```

3. **Seed sample data (optional)**
   ```bash
   npm run backend:seed
   ```

4. **Start your backend**
   ```bash
   npm run backend
   ```

### 📊 Data Storage Verification

When you register a user, the following happens:

1. **User Registration** (`POST /api/user/register`)
   - Validates email format and phone number
   - Checks for duplicate emails
   - Stores user in `users` collection
   - Returns user ID and details

2. **User Login** (`POST /api/user/login`)
   - Finds user by email
   - Verifies password
   - Returns user details and token

3. **Recharge Transaction** (`POST /api/user/recharge`)
   - Validates user and plan exist
   - Creates recharge record in `recharges` collection
   - Generates unique transaction ID

### 🔍 Database Collections Created

- **users**: User registration data
- **plans**: Available recharge plans
- **recharges**: Transaction history

### 📝 Sample User Registration Data
```json
{
  "name": "John Doe",
  "email": "john@example.com", 
  "password": "password123",
  "phone": "9876543210"
}
```

### 🛠️ Troubleshooting

**MongoDB not connecting?**
- Ensure MongoDB service is running
- Check connection string in `.env` file
- Verify port 27017 is available

**Data not saving?**
- Check backend console for error logs
- Verify all required fields are provided
- Check for validation errors

### 🧪 Testing Your Setup

1. **Register a new user** through your frontend
2. **Check backend console** for success logs
3. **Login with the same user** to verify data persistence
4. **Use MongoDB Compass** to view stored data visually

Your backend now properly stores all user registrations, logins, and recharge transactions in MongoDB!