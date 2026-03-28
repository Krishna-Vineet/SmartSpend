# SmartSpend

A modern expense tracking application that helps users manage their finances efficiently with intelligent categorization and insightful analytics.

## 🚀 Features

- **User Authentication**: Secure registration and login system with JWT tokens
- **Transaction Management**: Add, view, and categorize expenses
- **Smart Categorization**: Automatic transaction categorization using ML
- **Financial Analytics**: Visual insights and spending trends with charts
- **Bank Statement Import**: Parse and import bank statements automatically
- **Responsive Design**: Mobile-friendly interface built with React and Tailwind CSS

## 🛠 Tech Stack

### Backend
- **Node.js** with Express.js
- **Prisma ORM** with SQLite database
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads

### Frontend
- **React 18** with modern hooks
- **Vite** for fast development
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Recharts** for data visualization
- **Axios** for API calls

## 📁 Project Structure

```
SmartSpend/
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/         # API routes
│   │   ├── config/         # Database configuration
│   │   ├── utils/          # Utility functions
│   │   └── ml/             # Machine learning models
│   ├── prisma/             # Database schema and migrations
│   └── package.json
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── context/        # React context providers
│   │   ├── services/       # API service functions
│   │   └── utils/          # Frontend utilities
│   └── package.json
├── model/                  # ML model files
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Krishna-Vineet/SmartSpend
   cd SmartSpend
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up the database**
   ```bash
   cd ../backend
   npm run migrate
   ```

5. **Environment Variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   NODE_ENV=development
   JWT_SECRET=your-super-secret-jwt-key
   DATABASE_URL="file:./dev.db"
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The API will be available at `http://localhost:5000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info

### Transactions
- `GET /api/transactions` - Get all user transactions
- `POST /api/transactions` - Add new transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Statement Processing
- `POST /api/statement/upload` - Upload and parse bank statement

## 🗄 Database Schema

The application uses SQLite with Prisma ORM. The main entities are:

- **User**: Stores user authentication information
- **Transaction**: Stores financial transaction data with categorization

## 🔧 Development

### Available Scripts

**Backend:**
- `npm run dev` - Start development server
- `npm start` - Start production server
- `npm run migrate` - Run database migrations

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

The project follows modern JavaScript/React best practices:
- ES6+ syntax with modules
- Functional components with hooks
- Tailwind CSS for styling
- Prisma for database operations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions, please open an issue in the repository.

---

Built with ❤️ for better financial management
