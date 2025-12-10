# 🏋️ Gym Wrapped 2025

A Spotify Wrapped-style year-in-review for your gym progress. Celebrate your fitness journey with beautiful animations and insights into your workout year.

![Gym Wrapped Preview](https://img.shields.io/badge/React-18.0-61dafb?style=for-the-badge&logo=react)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

- **Apple-style Transitions** - Smooth, elegant slide animations
- **Dynamic Data Visualization** - Interactive calendar and muscle group charts
- **Personalized Stats** - Total workouts, hours, PRs, volume, and more
- **JSON-Driven** - Easy to customize with your own data
- **Responsive Design** - Works on desktop and mobile
- **IBM Plex Sans Font** - Clean, modern typography

## 📊 Your 2025 Stats

- 152 total workouts
- 240 hours of training
- 1,132 sets completed
- 6,590 reps
- 115 personal records
- 1.2M lbs total volume

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/gym-wrapped-2025.git

# Navigate to project directory
cd gym-wrapped-2025

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
gym-wrapped-2025/
├── public/
│   └── gym-data.json      # Your workout data
├── src/
│   ├── App.js             # Main component
│   └── index.js           # Entry point
├── package.json
└── README.md
```

## 🎨 Customization

### Update Your Data

Edit `public/gym-data.json` with your own stats:

```json
{
  "fitness_stats": {
    "total_workouts": 152,
    "total_duration_hours": 240,
    "total_sets": 1132,
    "total_reps": 6590,
    "personal_records": 115,
    "total_volume_lbs": 1200000,
    "muscle_groups": {
      "chest": 22,
      "legs": 24,
      "back": 20,
      "arms": 16,
      "shoulders": 11,
      "core": 7
    },
    "top_exercises": [
      { "name": "Chest Fly", "count": 70 },
      { "name": "Leg Extension", "count": 67 },
      { "name": "Preacher Curl Machine", "count": 65 }
    ]
  }
}
```

## 🎮 Controls

- **Arrow Keys** - Navigate between slides
- **Spacebar** - Next slide
- **Progress Dots** - Click to jump to any slide
- **Next/Back Buttons** - Click to navigate

## 🌐 Deployment

### GitHub Pages

```bash
npm run build
npm run deploy
```

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

1. Build the project: `npm run build`
2. Drag the `build` folder to [Netlify](https://netlify.com)
3. Done!

## 🛠️ Built With

- [React](https://reactjs.org/) - UI framework
- [Lucide React](https://lucide.dev/) - Icon library
- [Tailwind CSS](https://tailwindcss.com/) - Styling utilities
- [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans) - Typography

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 💡 Inspiration

Inspired by Spotify Wrapped's engaging year-in-review experience, adapted for fitness tracking.

## 📧 Contact

Questions or feedback? Open an issue or reach out!

---

**Made with 💪 and 🖥️ by [Luke Abraham]**