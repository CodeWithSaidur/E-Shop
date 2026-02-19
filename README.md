# Barbhuiya Enterprise (E-Shop)

A premium, high-performance e-commerce management platform built for **Barbhuiya Enterprise**. This application features a robust administrative suite for governing inventory with real-time image processing and secure Cloudinary integration.

## 🚀 Key Features

- **Industrial Premium Aesthetic**: Bold, high-contrast UI with no gradients or blurs, utilizing the "Barbhuiya Industrial" color palette.
- **Full Inventory CRUD**: Comprehensive Management Suite to Create, Read, Update, and Delete products in real-time.
- **Advanced Image Governance**:
  - **Dual Input**: Support for both live Camera capture and File Upload.
  - **Auto-Processing**: Client-side image compression via `browser-image-compression`.
  - **Smart Cropping**: Automatic 1:1 (800x800) square-cropping for consistent product photography.
  - **Secure Storage**: Server-side signed uploads to Cloudinary.
- **Governance Authentication**: NextAuth.js integration with Shop Owner credentials managed securely through environment variables.
- **Clean Architecture**: Built with a modular repository pattern separating Domain, Application, and Infrastructure layers.

## 🛠 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/)
- **Media Hosting**: [Cloudinary](https://cloudinary.com/)
- **Auth**: [NextAuth.js](https://next-auth.js.org/)
- **Styling**: [Tailwind CSS 4.0](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Validation**: [Zod](https://zod.dev/)

## 📦 Getting Started

### 1. Prerequisites
- Node.js 18+
- A running MongoDB instance (Local or Atlas)
- A Cloudinary account

### 2. Environment Setup
Create a `.env` file in the root directory and populate it with your credentials:

```env
# Database
DATABASE_URL="your_mongodb_connection_url"

# Authentication
NEXTAUTH_SECRET="your_secret_key"
NEXTAUTH_URL="http://localhost:3000"

# Shop Owner Governance
OWNER_EMAIL="owner@eshop.com"
OWNER_PASSWORD="your_secure_password"

# Cloudinary Config
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

### 3. Installation
```bash
npm install
```

### 4. Database Seeding
To initialize the Shop Owner user in the database:
```bash
npm run seed
```

### 5. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📐 Design System

The application uses a custom-tailored branding system defined in `globals.css`:
- `--brand-light`: #FFD400 (Vibrant Canary)
- `--brand-base`: #FFC300 (Safety Gold)
- `--brand-deep`: #FF8C00 (Industrial Orange)
- `--brand-accent`: #FF5F00 (Alert Red-Orange)

## 🛡 Security Note
This platform uses "Governance-first" authentication. The Shop Owner role is primarily governed by environment variables to ensure maximum security for administrative access.

---
© 2026 BARBHUIYA ENTERPRISE. All Rights Reserved.
