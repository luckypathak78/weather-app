🌤️ Weather App

A modern, responsive weather application that provides real-time weather information for cities around the world.

The application uses a JavaScript frontend, a secure Node.js + Express backend, and the OpenWeather API to fetch live weather data. The API key is securely stored on the backend using environment variables instead of exposing it in frontend code.

---

✨ Live Demo

🌐 Live Website:
https://luckypathak78.github.io/weather-app/

🔗 Backend API:
https://weather-app-ctcf.onrender.com

📂 GitHub Repository:
https://github.com/luckypathak78/weather-app

---

🚀 Features

- 🌍 Search weather by city
- 🌡️ Real-time temperature information
- 💧 Humidity information
- 🌤️ Dynamic weather descriptions
- ☀️ Weather-based emoji indicators
- 🔎 City search with validation
- ❌ Error handling for invalid cities
- 📱 Responsive design
- ✨ Modern glassmorphism UI
- 🌌 Gradient weather dashboard
- 🎨 Smooth animations and hover effects
- 🔐 API key protected through backend environment variables
- ⚡ REST API communication between frontend and backend

---

🛠️ Tech Stack

Frontend

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- GitHub Pages

Backend

- Node.js
- Express.js
- Axios
- CORS
- dotenv
- Render

API

- OpenWeather API

Development Tools

- Visual Studio Code
- Git
- GitHub
- Live Server

---

🏗️ Project Architecture

The application follows a simple client-server architecture:

                    ┌─────────────────────┐
                    │      User          │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   GitHub Pages     │
                    │ HTML/CSS/JavaScript │
                    └──────────┬──────────┘
                               │
                         HTTP Request
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Render Backend   │
                    │   Node + Express   │
                    └──────────┬──────────┘
                               │
                     API Request + API Key
                               │
                               ▼
                    ┌─────────────────────┐
                    │   OpenWeather API  │
                    └──────────┬──────────┘
                               │
                         Weather Data
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Express Backend  │
                    └──────────┬──────────┘
                               │
                         JSON Response
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Weather Dashboard │
                    └─────────────────────┘

---

📁 Project Structure

weather-app/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
│
├── index.html
├── index.js
├── style.css
└── README.md

Backend

"server.js" contains the Express server and handles requests to the OpenWeather API.

Frontend

"index.html" provides the application structure.

"style.css" handles the complete visual design and responsive layout.

"index.js" handles user interaction, API requests, weather data processing, and dynamic UI updates.

---

🔐 API Key Security

The OpenWeather API key is not stored in the frontend JavaScript.

Instead, the backend reads the key from an environment variable:

process.env.API_KEY

The local ".env" file contains:

API_KEY=YOUR_API_KEY

The ".env" file is excluded from Git using ".gitignore".

For production, the API key is stored securely as an Environment Variable on Render.

⚠️ Important

Never commit your ".env" file or expose your API key in frontend JavaScript.

---

⚙️ How It Works

When a user searches for a city:

1. The user enters a city name.
2. The frontend sends a request to the Express backend.
3. The backend receives the city name.
4. The backend sends a request to OpenWeather.
5. The API key is securely retrieved from the backend environment.
6. OpenWeather returns the weather information.
7. The backend sends the JSON response to the frontend.
8. JavaScript dynamically updates the weather card.

Example backend endpoint:

GET /weather?city=Delhi

Example:

https://weather-app-ctcf.onrender.com/weather?city=Delhi

---

💻 Run Locally

1. Clone the repository

git clone https://github.com/luckypathak78/weather-app.git

2. Open the project

cd weather-app

3. Install backend dependencies

cd backend
npm install

4. Create ".env"

Inside the "backend" folder, create:

.env

Add:

API_KEY=YOUR_OPENWEATHER_API_KEY

5. Start the backend

node server.js

You should see:

Server running on port 3000

6. Run the frontend

Open "index.html" using Live Server in VS Code.

The application will then communicate with:

http://localhost:3000/weather

---

🌐 Deployment

Frontend

The frontend is deployed using:

GitHub Pages

The frontend contains:

- "index.html"
- "style.css"
- "index.js"

Backend

The backend is deployed using:

Render

The backend contains:

- "server.js"
- "package.json"
- environment variables

API

Weather information is provided by:

OpenWeather

---

🎨 UI Highlights

The interface uses a modern visual design including:

- Glassmorphism cards
- Gradient backgrounds
- Soft shadows
- Glowing elements
- Rounded components
- Responsive layouts
- Animated weather icons
- Interactive search controls
- Mobile-friendly styling

The design is intended to provide a clean and modern weather-dashboard experience rather than a basic API demonstration.

---

🧪 Error Handling

The application handles several common situations:

Empty Search

If the user submits the form without entering a city:

Please enter a city

Invalid City

If the weather API cannot find the requested city:

Could not fetch weather data

Backend/API Errors

The Express server catches API errors and returns an appropriate error response instead of exposing internal server information.

---

🔮 Future Improvements

Planned improvements could include:

- 📅 5-day weather forecast
- 🌧️ Hourly forecast
- 📍 Current location detection
- 🌡️ Celsius/Fahrenheit toggle
- 🌙 Dark/light theme
- 🌅 Sunrise and sunset information
- 💨 Wind speed and direction
- 👁️ Visibility information
- 🌧️ Rain probability
- 📊 Weather charts
- 🗺️ Interactive weather map
- 📱 Progressive Web App support

---

📚 What I Learned

Building this project helped me practice:

- Working with REST APIs
- Fetching and handling JSON data
- JavaScript async/await
- DOM manipulation
- Error handling
- Express.js backend development
- CORS configuration
- Environment variables
- API key security
- Git and GitHub
- GitHub Pages deployment
- Render deployment
- Connecting a frontend to a deployed backend

---

👩‍💻 Author

Lucky

B.Tech CSE Student
GGSIPU

Connect with me

- GitHub: https://github.com/luckypathak78

---

⭐ Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub!

---

📄 License

This project is created for educational and portfolio purposes.
