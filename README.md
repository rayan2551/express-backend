## After-School Lessons App — Express Backend

This is the backend API for the After-School Lessons Web Application, developed for the CST3144 – Full Stack Development coursework. It is built using Node.js, Express, and the native MongoDB Node.js driver, as required by the module. The backend provides lesson data, processes orders, and serves static lesson images.

# Getting Started
Install Dependencies  
npm install

Run the Development Server  
npm run dev

# Environment Variables

Create a .env file in the backend root with:  

MONGODB_URI=your_connection_string
DB_NAME=fullstack  


This connects the backend to your MongoDB Atlas database.

# API Endpoints
GET /lessons  

Returns all lessons stored in the lesson collection.

POST /orders  

Creates a new order with customer details and the selected lesson items.
Saved in the order collection.

PUT /lessons/:id  

Updates any field of a lesson document (commonly used to update available lesson spaces after checkout).

# Static Files

Lesson images are served using Express static middleware:  

/images/<image_name>  


Place all lesson images inside the images/ directory.

# Hosting

The backend is deployed on Render and provides a live REST API for the Vue frontend.  

Backend URL (example):


https://express-backend-1g5j.onrender.com/lessons

# Author

Muhammad Rayan  
Student ID: M00957926  
Module: CST3144 – Full Stack Development
