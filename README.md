# 🚀 Campus-GIG | Frontend

### A Full-Stack Freelancing Marketplace for Students, Professionals & Clients

Campus-GIG is a freelancing marketplace designed to connect clients with talented students and professionals. The platform enables clients to publish projects, freelancers to discover opportunities and submit proposals, and both parties to collaborate through an integrated contract and work management system.

This repository contains the **frontend application** of Campus-GIG, built with React and Vite, providing a responsive and interactive user experience.

---

## ✨ Features

### 👤 Authentication & User Management
- User registration and login.
- Email verification workflow.
- Forgot password and password reset.
- Protected routes and role-based access.
- User profile management.
- Freelancer profile creation and editing.

### 💼 Project & Job Management
- Browse and explore available projects.
- Create and publish projects.
- Edit and manage published projects.
- Save and bookmark projects.
- Draft management.
- Project search and filtering.

### 📩 Proposal & Bidding System
- Submit project proposals.
- View received proposals.
- Manage submitted proposals.
- Edit or withdraw proposals.
- Client-side proposal management.

### 📋 Contract & Work Management
- Contract management.
- Contract status tracking.
- Work report submission.
- Report review and revision workflow.
- Contract review and rating functionality.

### 💬 Real-Time Communication
- Real-time messaging integration.
- STOMP and SockJS communication.
- Conversation management.
- Message status and communication updates.

### 🔔 Notifications
- Notification management.
- Notification panel.
- Activity-related notifications.

### 💳 Payment Workflow
- Razorpay payment workflow integration.
- Payment-related frontend interactions.
- Backend-integrated payment processing.

### 🛡️ Admin Dashboard
- Dedicated admin authentication.
- Protected administrative routes.
- Admin dashboard and statistics.
- Client and freelancer management.
- Project and application management.
- Report management.
- Technical support management.
- FAQ, terms and privacy management.

### 🎨 User Experience
- Responsive application layouts.
- Form validation.
- Interactive UI components.
- Toast notifications.
- Animated interfaces.
- Reusable components and utility functions.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI development |
| Vite 8 | Development server and build tool |
| Tailwind CSS 4 | Styling and responsive UI |
| React Router DOM 7 | Client-side routing |
| TanStack React Query 5 | Server-state management |
| Axios | HTTP requests and API integration |
| Zustand | Client-side state management |
| React Hook Form | Form management |
| Zod | Schema validation |
| Framer Motion | UI animations |
| STOMP.js | Real-time messaging protocol |
| SockJS Client | WebSocket communication fallback |
| Recharts | Charts and data visualization |
| Lucide React | Icon library |
| React Hot Toast | Toast notifications |
| React Dropzone | File upload interactions |
| date-fns | Date formatting |
| clsx & tailwind-merge | Conditional CSS class management |

---

## 🏗️ Frontend Architecture

The application follows a feature-based architecture to maintain separation of concerns, reusability, and maintainability.

```text
                    CAMPUS-GIG
                        |
                 React Application
                        |
          +-------------+-------------+
          |             |             |
        Pages       Components      Routes
          |             |             |
          +-------------+-------------+
                        |
                 Feature Modules
                        |
       +----------------+----------------+
       |        |        |        |       |
      Auth     Jobs    Proposals Contracts Chat
       |        |        |        |       |
       +--------+--------+--------+-------+
                        |
                  API Integration
                        |
                 Axios Instances
                        |
                 Backend REST APIs
                        |
             +----------+----------+
             |                     |
         Application          Real-Time
            APIs              Communication
                                  |
                              STOMP/SockJS
```

### Architecture Highlights

- Feature-based module organization.
- Reusable UI and layout components.
- Centralized API integration.
- Custom React hooks for feature-specific operations.
- React Query for server-state management.
- Zustand for client-side state.
- Dedicated protected routing for users and administrators.

---

## 📂 Project Structure

```text
frontend/
│
├── public/
│
├── src/
│   ├── api/
│   │   ├── axiosInstance.js
│   │   ├── adminAxiosInstance.js
│   │   └── endPoints.js
│   │
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   │
│   ├── features/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── chat/
│   │   ├── contracts/
│   │   ├── cookieConsent/
│   │   ├── dashboard/
│   │   ├── gigProfile/
│   │   ├── jobs/
│   │   ├── notifications/
│   │   ├── profile/
│   │   ├── proposals/
│   │   ├── reports/
│   │   ├── reviews/
│   │   ├── technicalSupport/
│   │   └── theme/
│   │
│   ├── lib/
│   │   ├── validators/
│   │   ├── constants.js
│   │   ├── errorMessages.js
│   │   ├── queryClient.js
│   │   └── socket.js
│   │
│   ├── pages/
│   │   └── admin/
│   │
│   ├── routes/
│   │   ├── AdminProtectedRoutes.jsx
│   │   ├── AdminRoutes.jsx
│   │   ├── AppRoutes.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- A running Campus-GIG backend server

### 1. Clone the Repository

```bash
git clone <YOUR_FRONTEND_REPOSITORY_URL>
```

### 2. Navigate to the Project Directory

```bash
cd Campus-Gig
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the frontend root directory.

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_MAIN_ADMIN_EMAIL=your-admin-email@example.com
```

**Environment Variable Description**

| Variable | Description |
|---|---|
| VITE_API_BASE_URL | Base URL of the Campus-GIG backend API |
| VITE_MAIN_ADMIN_EMAIL | Main administrator email configuration used by the frontend |

Replace the example email with the appropriate configured administrator email.

**Important:** Vite exposes variables prefixed with `VITE_` to browser-side code. Never store passwords, API secrets, private keys, or other confidential credentials in these variables.

### 5. Start the Development Server

```bash
npm run dev
```

The application will be available at the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Previews the production build locally |

### Production Build

To generate the production build:

```bash
npm run build
```

The optimized frontend files will be generated inside the `dist/` directory.

---

## 🔐 Authentication & Security

Campus-GIG frontend integrates with backend authentication and authorization services.

The application includes:

- Protected user routes.
- Dedicated admin authentication and protected routes.
- Role-based interface access.
- Form validation using React Hook Form and Zod.
- Centralized API integration.
- Backend-managed authentication and sensitive operations.

Authorization decisions and sensitive security checks must always be enforced by the backend.

---

## 💬 Real-Time Communication

The frontend integrates STOMP.js and SockJS Client for real-time communication with the backend.

The communication layer supports the platform's messaging functionality and real-time updates.

---

## 💳 Payment Integration

Campus-GIG integrates Razorpay into its payment workflow.

The frontend provides the payment-related user interactions, while payment verification and sensitive financial operations are handled by the backend.

The platform's workflow includes client payments, work report review, approval, and freelancer payout processing.

---

## 📊 Dashboard & Analytics

The application uses Recharts to visualize dashboard information.

Dashboard components provide statistical and graphical representations of relevant platform data.

---

## 📸 Application Screenshots

Screenshots of the actual Campus-GIG application will be added here.

| Module | Screenshot |
|---|---|
| Landing Page | Coming Soon |
| Client Dashboard | Coming Soon |
| Freelancer Dashboard | Coming Soon |
| Project Management | Coming Soon |
| Proposal Management | Coming Soon |
| Contract Management | Coming Soon |
| Real-Time Chat | Coming Soon |
| Admin Dashboard | Coming Soon |

---

## 🚀 Future Enhancements

Potential improvements include:

- Advanced project recommendation mechanisms.
- Enhanced analytics and reporting.
- Additional collaboration capabilities.
- Further performance optimization.
- Improved accessibility and user experience.

---

## 🎯 Project Objective

The primary objective of Campus-GIG is to create a digital freelancing ecosystem where students and professionals can showcase their skills, discover opportunities, collaborate with clients, and gain practical experience through real-world projects.

---

## 👨‍💻 Project Information

| Detail | Information |
|---|---|
| Project Name | Campus-GIG |
| Repository | Frontend |
| Project Type | Full-Stack Web Application |
| Frontend Framework | React |
| Build Tool | Vite |
| Academic Project | Yes |

---

## 📄 License

Add the applicable license information before distributing the repository.

---

<p align="center">
  <b>Campus-GIG</b>
  <br/>
  Connecting Talent With Opportunities. 🚀
</p>
