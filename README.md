# Blog Website

A full-featured blogging platform built with React, Vite, and Appwrite. This application allows users to create, edit, and manage blog posts with a rich text editor, user authentication, and image uploads.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Available Scripts](#available-scripts)
- [Operations & Features](#operations--features)
- [Components Overview](#components-overview)

## ✨ Features

- **User Authentication**

  - User registration with email and password
  - Secure login/logout functionality
  - Session management with Appwrite
  - Protected routes for authenticated users

- **Blog Post Management**

  - Create new blog posts with rich text content
  - Edit existing posts
  - Delete posts
  - View all posts
  - Individual post pages with detailed view
  - Featured image support for posts
  - Post status management (active/inactive)
  - Real-time updates

- **Rich Text Editor**

  - Powered by TinyMCE
  - Full formatting capabilities
  - HTML content parsing and rendering

- **Responsive Design**

  - Modern UI with Tailwind CSS
  - Mobile-friendly interface
  - Clean and intuitive user experience

- **File Management**
  - Image upload for featured images
  - File preview functionality
  - Secure file storage with Appwrite

## 🛠 Tech Stack

### Frontend

- **React 18.2.0** - UI library for building user interfaces
- **Vite 6.2.0** - Next-generation frontend build tool with HMR
- **React Router DOM 7.4.0** - Client-side routing
- **Redux Toolkit 2.6.1** - State management
- **React Redux 9.2.0** - React bindings for Redux
- **Tailwind CSS 4.0.15** - Utility-first CSS framework
- **@tailwindcss/vite 4.0.15** - Tailwind CSS Vite plugin

### Backend & Services

- **Appwrite 17.0.1** - Backend-as-a-Service (BaaS)
  - Database for storing posts
  - Authentication service
  - File storage service

### Form & Editor

- **React Hook Form 7.54.2** - Form validation and handling
- **TinyMCE React 6.0.0** - Rich text editor component
- **html-react-parser 5.2.2** - HTML to React parser

### Development Tools

- **ESLint 9.21.0** - Code linting
- **@vitejs/plugin-react 4.3.4** - React plugin for Vite

## 📁 Project Structure

```
BlogWebsite/
├── src/
│   ├── appwrite/           # Appwrite services
│   │   ├── auth.js         # Authentication service
│   │   └── config.js       # Database & storage service
│   ├── components/         # Reusable components
│   │   ├── Header/         # Header with navigation
│   │   ├── Footer/         # Footer component
│   │   ├── container/      # Container wrapper
│   │   ├── post-form/      # Post creation/editing form
│   │   ├── AuthLayout.jsx  # Protected route wrapper
│   │   ├── Button.jsx      # Button component
│   │   ├── Input.jsx       # Input component
│   │   ├── Login.jsx       # Login component
│   │   ├── Signup.jsx      # Signup component
│   │   ├── PostCard.jsx    # Post preview card
│   │   ├── RTE.jsx         # Rich text editor wrapper
│   │   ├── Select.jsx      # Select dropdown component
│   │   └── Logo.jsx        # Logo component
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Home page
│   │   ├── AllPosts.jsx    # All posts listing
│   │   ├── AddPost.jsx     # Add new post page
│   │   ├── EditPost.jsx    # Edit post page
│   │   ├── Post.jsx        # Single post view
│   │   ├── Login.jsx       # Login page
│   │   └── Signup.jsx      # Signup page
│   ├── store/              # Redux store
│   │   ├── store.js        # Redux store configuration
│   │   └── authSlice.js    # Authentication state slice
│   ├── config/             # App configuration
│   │   └── config.js       # Environment variables
│   ├── App.jsx             # Root component
│   ├── main.jsx           # Application entry point
│   ├── App.css            # App styles
│   └── index.css          # Global styles
├── public/                 # Static assets
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── eslint.config.js       # ESLint configuration
├── package.json           # Dependencies and scripts
└── README.md              # Project documentation
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Appwrite** account and project setup

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd BlogWebsite
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Appwrite**

   - Create an account at [Appwrite](https://appwrite.io/)
   - Create a new project
   - Set up a database with a collection for posts
   - Create a storage bucket for images
   - Enable email/password authentication

4. **Configure environment variables**

   Create a `src/config/config.js` file with your Appwrite credentials:

   ```javascript
   const config = {
     appWriteUrl: "YOUR_APPWRITE_ENDPOINT",
     appWriteProjectId: "YOUR_PROJECT_ID",
     appWriteDatabaseId: "YOUR_DATABASE_ID",
     appWriteCollectionId: "YOUR_COLLECTION_ID",
     appWriteBucketId: "YOUR_BUCKET_ID",
   };

   export default config;
   ```

5. **Configure Appwrite Collection Schema**

   Create a collection with the following attributes:

   - `title` (String, Required)
   - `content` (String, Required)
   - `featuredImage` (String, Required)
   - `status` (String, Required)
   - `createAT` (String)
   - `createdBy` (String, Required)

## 📜 Available Scripts

- **`npm run dev`** - Start development server (default: http://localhost:5173)
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview production build
- **`npm run lint`** - Run ESLint for code quality

## 🎯 Operations & Features

### Authentication Operations

1. **User Registration**

   - Navigate to `/signup`
   - Enter name, email, and password
   - Automatic login after successful registration

2. **User Login**

   - Navigate to `/login`
   - Enter email and password
   - Session maintained until logout

3. **User Logout**
   - Click logout button in header
   - All sessions terminated
   - Redirect to home page

### Blog Post Operations

1. **Create Post**

   - Login required
   - Navigate to `/add-post`
   - Enter title, content (using rich text editor)
   - Upload featured image
   - Set post status (active/inactive)
   - Submit to create post

2. **View All Posts**

   - Navigate to `/all-posts` (login required)
   - Browse all your posts
   - Click on any post card to view details

3. **View Single Post**

   - Navigate to `/post/:slug`
   - View full post content with featured image
   - Available to all users (no login required)

4. **Edit Post**

   - Navigate to `/edit-post/:slug` (login required)
   - Modify title, content, or featured image
   - Update post status
   - Save changes

5. **Delete Post**
   - Available in post detail view
   - Only post owner can delete
   - Removes post and associated image

### File Operations

1. **Upload Featured Image**

   - Select image file during post creation/editing
   - Automatic upload to Appwrite storage
   - File preview generation

2. **Image Management**
   - Old images automatically deleted when updated
   - Secure storage with Appwrite

## 🧩 Components Overview

### Core Components

- **AuthLayout** - Protects routes and manages authentication state
- **Header** - Navigation bar with conditional rendering based on auth status
- **Footer** - Site footer with links and information
- **Container** - Wrapper component for consistent layout

### Form Components

- **Input** - Reusable input field with React Hook Form integration
- **Button** - Styled button component
- **Select** - Dropdown select component
- **RTE** - Rich Text Editor wrapper using TinyMCE

### Feature Components

- **Login/Signup** - Authentication forms
- **PostForm** - Comprehensive form for creating/editing posts
- **PostCard** - Preview card for blog posts
- **Logo** - Application logo component

### Pages

- **Home** - Landing page showing all active posts
- **AllPosts** - User's post management dashboard
- **AddPost** - Create new blog post
- **EditPost** - Edit existing post
- **Post** - Single post detail view
- **Login/Signup** - Authentication pages

## 🔐 Authentication Flow

1. User visits the site
2. App checks for existing session with Appwrite
3. If authenticated, user data loaded into Redux store
4. Protected routes accessible only to authenticated users
5. Logout clears all sessions and resets Redux state

## 📊 State Management

The application uses Redux Toolkit for state management:

- **authSlice** - Manages authentication state
  - `status`: Authentication status
  - `userData`: Current user information
  - Actions: `login`, `logout`

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **Responsive design** for mobile and desktop
- **Modern UI** with clean aesthetics
- **Custom CSS** for specific component styling

## 🔧 Development

The project uses modern development practices:

- **Hot Module Replacement (HMR)** with Vite
- **Component-based architecture**
- **Service layer pattern** for API calls
- **Custom hooks** for reusable logic
- **Protected routes** with AuthLayout

## 📝 Notes

- The app uses Appwrite v17.0.1 for backend services
- All sensitive data should be stored in environment variables
- TinyMCE requires an API key for production use
- Posts are identified by unique slugs
- File uploads are handled securely through Appwrite Storage

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React, Vite, and Appwrite**
