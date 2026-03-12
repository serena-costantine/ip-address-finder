# IP Address Finder 🌍

A modern React web application that displays your current IP address, approximate location, and ISP information with an interactive map visualization.

## 📋 Features

- **Real-time IP Detection**: Automatically fetches and displays your IPv4 address
- **Location Information**: Shows your approximate location (city, region, country)
- **ISP Details**: Displays your Internet Service Provider information
- **Interactive Map**: Visualizes your location on an interactive map with a marker
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **Clean UI**: Modern and intuitive user interface

## 🛠️ Technologies Used

- **React 19** - Frontend framework
- **Axios** - HTTP client for API requests
- **React Map GL** - Map component for React
- **MapTiler** - Map tiles and styling
- **ipapi.co** - IP geolocation API
- **Create React App** - Project setup and configuration

## 📦 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager
- **MapTiler API Key** (get one free at [maptiler.com](https://www.maptiler.com/))

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ip-address-finder.git
   cd ip-address-finder
   ```

2. **Navigate to the app directory**
   ```bash
   cd ip-app
   ```

3. **Install dependencies (Download Node Modules)**
   
   This command will download all required packages and create a `node_modules` folder:
   
   Using npm:
   ```bash
   npm install
   ```
   
   Or using yarn:
   ```bash
   yarn install
   ```
   
   This will install all dependencies listed in `package.json` including:
   - React
   - Axios
   - React Map GL
   - Mapbox GL
   - And other required packages

4. **Configure MapTiler API Key**
   
   Open `src/Map.js` and replace the placeholder API key with your own:
   ```javascript
   mapboxAccessToken="YOUR_MAPTILER_API_KEY"
   ```
   And in the mapStyle URL:
   ```javascript
   mapStyle={`https://api.maptiler.com/maps/basic-v2/style.json?key=YOUR_MAPTILER_API_KEY`}
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 💻 Usage

Once the application is running:

1. The app automatically detects your IP address
2. Your location is displayed on the left panel
3. An interactive map on the right shows your approximate location with a pin marker
4. You can zoom and pan the map to explore the area

## 📁 Project Structure

```
ip-app/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Application styles
│   ├── Map.js          # Map component
│   ├── index.js        # Entry point
│   ├── index.css       # Global styles
│   └── ...
├── package.json
└── README.md
```

## 🔑 API Information

### IP Geolocation API (ipapi.co)

This project uses the free tier of ipapi.co API which provides:
- IP address detection
- Geolocation data (latitude, longitude)
- City, region, and country information
- ISP/Organization details

**Rate Limit**: 1,000 requests per day (free tier)

### MapTiler API

Used for map rendering and visualization. You need to:
1. Sign up at [maptiler.com](https://www.maptiler.com/)
2. Get your free API key
3. Replace it in the `Map.js` file

## 🎨 Available Scripts

In the `ip-app` directory:

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
