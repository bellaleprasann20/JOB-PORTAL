# 🚀 Professional Job Portal (MERN Stack)

A comprehensive Job Portal application featuring Role-Based Access Control (RBAC), an ATS-friendly resume matching algorithm, and real-time job application tracking.

## ✨ Key Features

-   **Multi-User Roles:** Specific dashboards for **Job Seekers**, **Employers**, and **Admins**.
-   **ATS Matching Algorithm:** Calculates a match percentage (up to 75%+) between candidate resumes and job descriptions using MongoDB Aggregation.
-   **Job Management:** Employers can post, edit, and manage job listings and track applicants.
-   **Application Tracking:** Job seekers can upload PDF resumes and track their application status in real-time.
-   **Protected Routes:** Secure navigation using JWT (JSON Web Tokens) and custom RBAC middleware.
-   **Email Notifications:** Automated email alerts for application status updates using Nodemailer.

## 🛠️ Tech Stack

**Frontend:** React.js, Tailwind CSS, Lucide Icons, Axios.
**Backend:** Node.js, Express.js, JWT, Multer (File Uploads).
**Database:** MongoDB (Mongoose ODM).
**Deployment:** Railway (Backend), Vercel (Frontend).

## 📁 Project Structure

```text
job-portal/
├── client/           # React Frontend
├── server/           # Node + Express Backend
└── README.md