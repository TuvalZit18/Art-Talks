# Art Talks

Art Talks is a full-stack web application built as part of a Full Stack Developer technical assessment.

The application presents an art gallery where users can browse artwork, search by artwork or artist, and open a dedicated discussion page for each image. The discussion page includes a real-time chat powered by WebSockets.

## Features

### Gallery

- Display a gallery of artwork cards
- Each card includes:
  - Artwork image
  - Artwork name
  - Artist name
  - Description
- Search by artwork name or artist name

### Discussion Page

- Display the selected artwork
- Show artwork information
- Real-time chat interface
- Messages are synchronized through WebSockets

### Backend

- REST API for retrieving artwork data
- WebSocket server for live chat communication

## Tech Stack

### Frontend

- React
- JavaScript
- React Router
- CSS

### Backend

- Node.js
- Express
- WebSocket (`ws`)

## Project Structure

```
Art-Talks
├── client
│   ├── src
│   └── ...
├── server
│   ├── routes
│   ├── controllers
│   ├── websocket
│   └── ...
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/TuvalZit18/Art-Talks.git
cd Art-Talks
```

Install dependencies for both the frontend and backend.

Backend:

```bash
cd server
npm install
```

Frontend:

```bash
cd ../client
npm install
```

## Running the Project

Start the backend:

```bash
cd server
npm start
```

Start the frontend:

```bash
cd client
npm start
```

Open your browser at:

```
http://localhost:3000
```

## Implemented Requirements

- ✅ Hardcoded gallery of artwork
- ✅ Artwork search by title and artist
- ✅ Artwork discussion page
- ✅ Real-time chat using WebSockets
- ✅ Backend API serving artwork data (Bonus)

## Future Improvements

- Persist chat history in a database
- User authentication
- Multiple chat rooms
- Image metadata on hover
- Responsive mobile layout
- Unit and integration tests

## Screenshots

_Add screenshots here._

## Author

**Tuval Zitelbach**

GitHub: https://github.com/TuvalZit18
