# Hamido Teck Portfolio

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features

- **Modern UI/UX**: Clean design with sticky navbar, hero section, and smooth animations.
- **Responsive**: Fully responsive layout for all devices.
- **Dynamic Projects**: Fetch projects from Supabase or use built-in mock data.
- **Settings Modal**: Configure Supabase credentials directly from the UI.
- **Contact Form**: Ready-to-use contact form layout.

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

## Supabase Integration

This portfolio supports fetching project data from a Supabase database.

1.  Click the **Settings** button in the navbar.
2.  Enter your **Supabase URL** and **Anon Key**.
3.  Click **Save Changes**.

If no keys are provided, the application will automatically fall back to the mock data located in `src/data/mockProjects.js`.

### Database Schema

If you use Supabase, create a `projects` table with the following columns:

- `id` (int8, primary key)
- `title` (text)
- `description` (text)
- `tags` (text array)
- `image` (text, url)
- `link` (text, url)
- `github` (text, url)
- `created_at` (timestamptz)

## Technologies Used

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Supabase Client
