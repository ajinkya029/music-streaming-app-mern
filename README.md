# 🎵 Wave – Music Streaming App

![React](https://img.shields.io/badge/React-2026?style=for-the-badge&logo=react&logoColor=61DAFB&color=20232A)
![Node.js](https://img.shields.io/badge/Node.js-2026?style=for-the-badge&logo=node.js&logoColor=white&color=339933)
![Express.js](https://img.shields.io/badge/Express.js-2026?style=for-the-badge&logo=express&logoColor=white&color=000000)
![MongoDB](https://img.shields.io/badge/MongoDB-2026?style=for-the-badge&logo=mongodb&logoColor=white&color=47A248)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B?style=for-the-badge&logo=javascript&logoColor=black&color=F7DF1E)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool?style=for-the-badge&logo=vite&logoColor=white&color=646CFF)
![JWT](https://img.shields.io/badge/JWT-Authentication?style=for-the-badge&logo=jsonwebtokens&logoColor=white&color=000000)

A modern, responsive music streaming application inspired by Spotify, built using the **MERN stack**. Wave lets users discover music, explore genres, play tracks, like their favourite songs, and create personalized playlists.

---

## 📸 Screenshots

### 🏠 Home

![Home Page](screenshots/home.png)

### 🔍 Search

![Search Page](screenshots/search.png)

### 📚 Your Library

![Your Library](screenshots/library.png)

### ❤️ Liked Songs

![Liked Songs](screenshots/liked-songs.png)

### 🎵 Custom Playlist

![Custom Playlist](screenshots/custom-playlist.png)

### 🔐 Login

![Login Page](screenshots/login.png)

### 📝 Register

![Register Page](screenshots/register.png)

---

## ✨ Features

### 🎧 Music Streaming

- Play and pause music.
- Skip to the next or previous track.
- Seek through audio tracks.
- Adjust playback volume.
- Shuffle tracks.
- Repeat playback.

### 🎼 Music Discovery

- Browse available music.
- Search songs, artists, and albums.
- Explore music by genre:
  - Chill
  - Pop
  - Electronic
  - Indie

### ❤️ Liked Songs

- Like and unlike tracks.
- Save favourite songs to your personal collection.
- View all liked songs in one place.

### 📂 Playlist Management

- Create personalized playlists.
- Add tracks to existing playlists.
- Remove tracks from playlists.
- View and play playlist tracks.

### 🔐 Authentication

- User registration and login.
- Password hashing with bcrypt.
- JWT-based authentication.
- Protected user-specific operations.

### 📱 Responsive Design

- Modern Spotify-inspired interface.
- Responsive layout for different screen sizes.
- Interactive music player.

---

## 🛠️ Technologies Used

### Frontend

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Router
- Axios
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Multer

---

## 📁 Project Structure

```text
music-streaming-app-mern/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── App.jsx
│       ├── api.js
│       ├── data.js
│       ├── PlayerContext.jsx
│       └── styles.css
│
├── server/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── index.js
│   │   └── seed.js
│   │
│   ├── uploads/
│   └── .env.example
│
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ajinkya029/music-streaming-app-mern.git
```

### 2. Navigate to the Project

```bash
cd music-streaming-app-mern
```

### 3. Install Root Dependencies

```bash
npm install
```

### 4. Install Client and Server Dependencies

```bash
npm run install:all
```

### 5. Configure Environment Variables

Navigate to the `server` directory and create a `.env` file using `.env.example` as a template.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/wave
JWT_SECRET=your_generated_jwt_secret
```

**Generate a secure JWT secret:**

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the generated value into `JWT_SECRET`.

### 6. Start the Application

From the project root, run:

```bash
npm run dev
```

The application will be available at:

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000

---

## 🌱 Database Seeding

Wave automatically inserts eight demo tracks into MongoDB when the backend starts and the database contains no tracks.

The seeding process is handled by `server/src/seed.js`.

You do not need to execute the seed file manually.

---

## 🔑 Environment Variables

| Variable     | Description                               |
| ------------ | ----------------------------------------- |
| `PORT`       | Backend server port                       |
| `MONGO_URI`  | MongoDB connection string                 |
| `JWT_SECRET` | Secret used to sign and verify JWT tokens |

---

## 🎵 How to Use

1. Register a new account or log in.
2. Explore the available music.
3. Browse tracks by genre.
4. Play your favourite songs.
5. Like tracks to save them to your collection.
6. Create playlists and add tracks.
7. Enjoy your personalized music library.

---

## 🔮 Future Improvements

- Personalized music recommendations.
- Recently played tracks.
- Listening history.
- Advanced music filtering.
- Playlist cover customization.
- Social playlist sharing.
- Improved audio streaming and queue management.

---

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: [@ajinkya029](https://github.com/ajinkya029)

---

## 📄 License

This project is intended for educational and portfolio purposes.

Use properly licensed or royalty-free audio when deploying or distributing your own music library.

---

<p align="center">
  Made with ❤️ using the MERN Stack
</p>
