After-School Lessons App — Express Backend
Getting Started

Install dependencies:

npm install
npm run dev


Create a .env file in the backend root:

MONGODB_URI=your_connection_string
DB_NAME=fullstack


This connects the application to your MongoDB Atlas database.
The backend uses the native MongoDB Node.js driver as required by the coursework.

Using the Backend

This backend provides REST API endpoints used by the Vue.js frontend for managing lessons and processing orders.
Images for lessons are served from the images folder using Express static file middleware.

API Endpoints

GET /lessons
Returns all lessons stored in the database.

POST /orders
Creates a new order containing customer details and selected lessons.

PUT /lessons/:id
Updates any field of a lesson document (e.g., spaces available).

Static Files

Lesson images are served from:

/images/<image_name>


Place lesson images inside the images directory.

Hosting

The backend is deployed using Render.
(need to upload once done.)

Author:
Muhammad Rayan (rayan2551)
ID: M00957926
Full Stack Development
