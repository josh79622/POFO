# POFO - Bilingual Portfolio Platform

POFO is a dynamic, multi-user portfolio platform built with React, Tailwind CSS, and Firebase. It features a public-facing landing page showcasing all users, individual portfolio sites, and a robust Admin CMS for content management.

## 🚀 Features

*   **Multi-User Platform:** Users can sign up and create their own dedicated portfolio page (e.g., `domain.com/#/username`).
*   **Bilingual Support:** Full English and Chinese (Traditional) support with an instant language toggler.
*   **Admin Dashboard (CMS):**
    *   **Secure Authentication:** Simple User ID/Password login system.
    *   **Project Management:** Create, Read, Update, and Delete projects.
    *   **Drag-and-Drop:** Reorder projects easily.
    *   **Global Settings:** Manage profile pictures, SEO titles, hero text, "About Me" content, and social links.
*   **Rich Media Support:** Automatically embeds YouTube videos, Google Drive previews, and direct video files in project details.
*   **Responsive Design:** Fully styled with Tailwind CSS for mobile, tablet, and desktop.

## 🛠️ Tech Stack

*   **Frontend:** React 19, React Router v7
*   **Styling:** Tailwind CSS
*   **Backend / Database:** Firebase Firestore (v12)
*   **Icons:** Lucide React

## 📦 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/pofo.git
    cd pofo
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Firebase Configuration:**
    The project uses Firebase Firestore.
    *   Create a project at [Firebase Console](https://console.firebase.google.com/).
    *   Enable **Firestore Database**.
    *   Update the configuration in `constants.ts`:

    ```typescript
    // constants.ts
    export const FIREBASE_CONFIG = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_PROJECT_ID.appspot.com",
      messagingSenderId: "YOUR_SENDER_ID",
      appId: "YOUR_APP_ID"
    };
    ```

4.  **Run the application:**
    ```bash
    npm start
    # or
    npm run dev
    ```

## 🗄️ Data Structure (Firestore)

The application automatically creates documents in the following collections:

*   **`users`**: Stores user credentials and creation date.
*   **`settings`**: Stores site configuration (Hero text, About me, Avatar URL) keyed by User ID.
*   **`projects`**: Stores individual project data linked by `ownerId`.

## 📖 Usage Guide

### For Visitors
1.  Navigate to the **Home Page** to see a list of all portfolios.
2.  Click on a user card to view their specific portfolio.
3.  Use the **EN/中文** toggle in the navbar to switch languages.

### For Portfolio Owners
1.  Navigate to `/admin`.
2.  Click **"No account? Create one"**.
3.  Enter a unique **User ID** (this will be your URL slug), a display name, and a password.
4.  Once logged in:
    *   **Projects Tab:** Add your projects. Use the drag handle to reorder them.
    *   **Global Settings Tab:** Update your Avatar URL, Hero Title, About text, and contact links.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
