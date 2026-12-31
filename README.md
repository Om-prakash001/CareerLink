# CareerLink: Job Portal (MERN)

A role-based recruitment platform where job seekers apply for jobs, employers manage them, and a super admin oversees the portal.

## Features

**Job seeker**
- Browse jobs and apply with an uploaded resume
- Track application status
- Manage profile and photo, and use the resume builder

**Employer**
- Post, edit, delete and restore jobs
- Review applications and update their status

**Super admin**
- View seekers, employers, jobs and applications
- Delete and restore users

## Security
- JWT authentication and role-based access
- Passwords hashed with bcrypt, minimum 6 characters
- Password reset by email, with a link that expires in 15 minutes
- Rate limiting on the API, login and password reset
- Deleted accounts are blocked on protected routes

## Tech stack
React, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, Mongoose, Cloudinary, Nodemailer

## Run locally

```bash
git clone https://github.com/Om-prakash001/careerlink.git
cd careerlink
```

Create `Server/.env`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
FRONTEND_URL=http://localhost:5173
EMAIL_USER=your_email
EMAIL_PASS=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:

```bash
cd Server
npm install
npm start
```

Start the frontend in a second terminal:

```bash
cd client
npm install
npm run dev
```

## Screenshots

### Home page
![Home page](screenshots/home.png)

### Job list
![Job list](screenshots/jobs.png)

### Seeker applications
![Seeker applications](screenshots/jobseeker.png)

### Employer dashboard
![Employer dashboard](screenshots/employer.png)

### Admin dashboard
![Admin dashboard](screenshots/admin.png)
