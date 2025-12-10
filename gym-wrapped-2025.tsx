import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ChevronRight, ChevronLeft, Dumbbell, Calendar, TrendingUp, Award, Flame } from 'lucide-react';
import gymDataJson from './gym-data.json';

const GymWrapped = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState('forward');
  const [gymData, setGymData] = useState(null);
  const [loading, setLoading] = useState(true);

  const totalSlides = 9;

  useEffect(() => {
    const loadData = async () => {
      try {
        // Read the JSON file using the exact filename from upload
        setGymData(gymDataJson);
        setLoading(false);
      } catch (error) {
        console.error('Error loading gym data:', error);
        console.error('File not found - using fallback data with -1 values');
        // Fallback to -1 values to verify file reading is working
        const fallbackData = {
          "fitness_stats": {
            "year": -1,
            "total_workouts": -1,
            "total_duration_hours": -1,
            "total_sets": -1,
            "total_reps": -1,
            "personal_records": -1,
            "total_volume_lbs": -1,
            "muscle_groups": {
              "chest": -1,
              "legs": -1,
              "back": -1,
              "arms": -1,
              "shoulders": -1,
              "core": -1
            },
            "top_exercises": [
              { "name": "File Not Found", "count": -1 },
              { "name": "File Not Found", "count": -1 },
              { "name": "File Not Found", "count": -1 }
            ]
          }
        };
        setGymData(fallbackData);
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  const generateWorkoutDays = useCallback((totalWorkouts) => {
    const days = new Set();
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const decemberStart = daysInMonth.slice(0, 11).reduce((a, b) => a + b, 0);
    
    while (days.size < totalWorkouts) {
      const day = Math.floor(Math.random() * decemberStart);
      days.add(day);
    }
    return Array.from(days).sort((a, b) => a - b);
  }, []);

  const [workoutDays] = useState(() => generateWorkoutDays(152));

  const stats = gymData?.fitness_stats || {};
  const totalWorkouts = stats.total_workouts || 152;
  const totalHours = stats.total_duration_hours || 240;
  const totalSets = stats.total_sets || 1132;
  const totalReps = stats.total_reps || 6590;
  const personalRecords = stats.personal_records || 115;
  const totalVolume = (stats.total_volume_lbs || 1200000) / 1000000;
  
  const muscleData = useMemo(() => {
    const groups = stats.muscle_groups || {};
    return [
      { name: 'Chest', percentage: groups.chest || 22, color: '#1db954' },
      { name: 'Legs', percentage: groups.legs || 24, color: '#1ed760' },
      { name: 'Back', percentage: groups.back || 20, color: '#1aa34a' },
      { name: 'Arms', percentage: groups.arms || 16, color: '#169c46' },
      { name: 'Shoulders', percentage: groups.shoulders || 11, color: '#138a3e' },
      { name: 'Core', percentage: groups.core || 7, color: '#0e7a35' }
    ];
  }, [stats.muscle_groups]);

  const exercisesWithMedals = useMemo(() => {
    const exercises = stats.top_exercises || [
      { name: 'Chest Fly', count: 70 },
      { name: 'Leg Extension', count: 67 },
      { name: 'Preacher Curl Machine', count: 65 }
    ];
    
    return exercises.map((ex, idx) => ({
      ...ex,
      medal: ['🥇', '🥈', '🥉'][idx],
      color: ['from-yellow-500 to-yellow-600', 'from-gray-400 to-gray-500', 'from-orange-600 to-orange-700'][idx]
    }));
  }, [stats.top_exercises]);

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      setDirection('forward');
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection('backward');
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const renderCalendar = useCallback(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    
    return (
      <div className="grid grid-cols-3 gap-6 max-w-5xl">
        {months.map((month, monthIdx) => {
          const startDay = daysInMonth.slice(0, monthIdx).reduce((a, b) => a + b, 0);
          const monthDays = daysInMonth[monthIdx];
          const weeks = [];
          
          for (let week = 0; week < 5; week++) {
            const days = [];
            for (let day = 0; day < 7; day++) {
              const dayNum = week * 7 + day;
              if (dayNum < monthDays) {
                const dayOfYear = startDay + dayNum;
                const isWorkoutDay = workoutDays.includes(dayOfYear);
                days.push(
                  <div
                    key={`${month}-${dayNum}`}
                    className={`w-3 h-3 rounded-sm transition-all duration-300 ${
                      isWorkoutDay ? 'bg-green-500 shadow-md shadow-green-500/50' : 'bg-gray-800'
                    }`}
                  />
                );
              } else {
                days.push(<div key={`${month}-empty-${dayNum}`} className="w-3 h-3" />);
              }
            }
            weeks.push(
              <div key={`${month}-week-${week}`} className="flex gap-1">
                {days}
              </div>
            );
          }
          
          return (
            <div key={month} className="flex flex-col items-center">
              <p className="text-xs text-gray-500 mb-2 font-semibold">{month}</p>
              <div className="space-y-1">
                {weeks}
              </div>
            </div>
          );
        })}
      </div>
    );
  }, [workoutDays]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
        <div className="text-2xl text-green-500">Loading your Gym Wrapped...</div>
      </div>
    );
  }

  const slides = [
    <div key="intro" className="slide-content">
      <Dumbbell className="w-24 h-24 mb-8 text-green-500 animate-bounce" />
      <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
        Your 2025
      </h1>
      <h2 className="text-7xl font-black mb-8 text-white">
        GYM WRAPPED
      </h2>
      <p className="text-2xl text-gray-400">Let's see what you accomplished</p>
    </div>,

    <div key="workouts" className="slide-content">
      <p className="text-2xl text-gray-400 mb-4 slide-fade-1">You completed</p>
      <h1 style={{ fontSize: '220px' }} className="font-black text-green-500 leading-none slide-scale">
        {totalWorkouts}
      </h1>
      <p className="text-4xl text-white mt-6 slide-fade-2">workouts this year</p>
      <p className="text-xl text-gray-400 mt-8 slide-fade-3">That's 3 times per week on average!</p>
    </div>,

    <div key="duration" className="slide-content">
      <Flame className="w-16 h-16 mb-6 text-orange-500 animate-pulse slide-fade-1" />
      <p className="text-2xl text-gray-400 mb-4 slide-fade-1">You spent</p>
      <h1 style={{ fontSize: '200px' }} className="font-black text-orange-500 leading-none slide-scale">
        {totalHours}
      </h1>
      <p className="text-4xl text-white mt-6 slide-fade-2">hours crushing it</p>
      <p className="text-xl text-gray-400 mt-8 slide-fade-3">That's 10 full days of pure dedication</p>
    </div>,

    <div key="sets-reps" className="slide-content">
      <div className="mb-16 slide-fade-1">
        <p className="text-2xl text-gray-400 text-center mb-4">Sets completed</p>
        <h2 className="text-9xl font-black text-purple-500 text-center">{totalSets.toLocaleString()}</h2>
      </div>
      <div className="slide-fade-2">
        <p className="text-2xl text-gray-400 text-center mb-4">Total reps</p>
        <h2 className="text-9xl font-black text-pink-500 text-center">{totalReps.toLocaleString()}</h2>
      </div>
      <p className="text-2xl text-gray-400 mt-12 slide-fade-3">Every single rep brought you closer</p>
    </div>,

    <div key="volume" className="slide-content">
      <TrendingUp className="w-16 h-16 mb-6 text-blue-500 animate-bounce slide-fade-1" />
      <p className="text-2xl text-gray-400 mb-4 slide-fade-1">You lifted a total of</p>
      <h1 style={{ fontSize: '190px' }} className="font-black text-blue-500 leading-none slide-scale">
        {totalVolume}M
      </h1>
      <p className="text-4xl text-white mt-6 slide-fade-2">pounds</p>
      <div className="mt-10 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl border border-blue-500/30 slide-fade-3">
        <p className="text-2xl text-gray-300">That's heavier than</p>
        <p className="text-3xl font-bold text-blue-400 mt-2">🐘 8 African Elephants</p>
      </div>
    </div>,

    <div key="prs" className="slide-content">
      <Award className="w-20 h-20 mb-6 text-yellow-500 animate-spin-slow slide-fade-1" />
      <p className="text-2xl text-gray-400 mb-4 slide-fade-1">You set</p>
      <h1 style={{ fontSize: '220px' }} className="font-black text-yellow-500 leading-none slide-scale">
        {personalRecords}
      </h1>
      <p className="text-4xl text-white mt-6 slide-fade-2">Personal Records</p>
      <p className="text-xl text-gray-400 mt-8 slide-fade-3">Breaking limits all year long 🔥</p>
    </div>,

    <div key="calendar" className="slide-content overflow-auto py-8">
      <Calendar className="w-12 h-12 mb-6 text-green-500 slide-fade-1" />
      <h2 className="text-4xl font-black text-white mb-2 slide-fade-1">Your Year in Workouts</h2>
      <p className="text-lg text-gray-400 mb-8 slide-fade-2">Every green dot is a day you showed up</p>
      <div className="slide-fade-3">
        {renderCalendar()}
      </div>
    </div>,

    <div key="muscles" className="slide-content">
      <h2 className="text-4xl font-black text-white mb-12 slide-fade-1">Muscle Group Focus</h2>
      <div className="w-full max-w-2xl space-y-4">
        {muscleData.map((muscle, idx) => (
          <div key={muscle.name} className={`slide-item-${idx + 1}`}>
            <div className="flex justify-between mb-2">
              <span className="text-xl text-gray-300 font-semibold">{muscle.name}</span>
              <span className="text-xl text-gray-400">{muscle.percentage}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden">
              <div
                className="h-full rounded-full bar-fill"
                style={{
                  width: `${muscle.percentage}%`,
                  backgroundColor: muscle.color,
                  boxShadow: `0 0 20px ${muscle.color}80`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>,

    <div key="exercises" className="slide-content">
      <h2 className="text-4xl font-black text-white mb-4 slide-fade-1">Your Top 3 Exercises</h2>
      <p className="text-lg text-gray-400 mb-12 slide-fade-2">The ones you couldn't get enough of</p>
      <div className="space-y-8 w-full max-w-lg">
        {exercisesWithMedals.map((exercise, idx) => (
          <div
            key={exercise.name}
            className={`p-6 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl border border-gray-700 slide-item-${idx + 1}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-5xl">{exercise.medal}</span>
                <div>
                  <h3 className="text-2xl font-bold text-white">{exercise.name}</h3>
                  <p className="text-lg text-gray-400">{exercise.count} times</p>
                </div>
              </div>
              <div className={`text-4xl font-black bg-gradient-to-r ${exercise.color} bg-clip-text text-transparent`}>
                #{idx + 1}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600;700&display=swap');
        
        * {
          font-family: 'IBM Plex Sans', sans-serif;
        }
        
        .slide-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem;
          min-height: 100vh;
        }

        .slide-container {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
        }

        .slide-wrapper {
          position: absolute;
          width: 100%;
          height: 100%;
          transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), 
                      opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
                      filter 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .slide-active {
          transform: translateX(0) scale(1);
          opacity: 1;
          filter: blur(0);
          z-index: 2;
        }

        .slide-prev {
          transform: translateX(-100%) scale(0.9);
          opacity: 0;
          filter: blur(10px);
          z-index: 1;
        }

        .slide-next {
          transform: translateX(100%) scale(0.9);
          opacity: 0;
          filter: blur(10px);
          z-index: 1;
        }

        .slide-active .slide-fade-1 {
          animation: appleSlideIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s both;
        }

        .slide-active .slide-fade-2 {
          animation: appleSlideIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s both;
        }

        .slide-active .slide-fade-3 {
          animation: appleSlideIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both;
        }

        .slide-active .slide-scale {
          animation: appleScaleIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both;
        }

        .slide-active .slide-item-1 { animation: appleSlideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.15s both; }
        .slide-active .slide-item-2 { animation: appleSlideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.25s both; }
        .slide-active .slide-item-3 { animation: appleSlideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.35s both; }
        .slide-active .slide-item-4 { animation: appleSlideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.45s both; }
        .slide-active .slide-item-5 { animation: appleSlideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.55s both; }
        .slide-active .slide-item-6 { animation: appleSlideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.65s both; }

        .slide-active .bar-fill {
          animation: barGrow 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both;
        }

        @keyframes appleSlideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes appleScaleIn {
          from {
            opacity: 0;
            transform: scale(0.3);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes barGrow {
          from {
            width: 0 !important;
          }
        }

        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .nav-button {
          position: fixed;
          bottom: 2rem;
          background: rgba(29, 185, 84, 0.9);
          backdrop-filter: blur(10px);
          color: black;
          font-weight: bold;
          padding: 1rem 2rem;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          border: none;
          box-shadow: 0 10px 40px rgba(29, 185, 84, 0.3);
        }

        .nav-button:hover {
          transform: scale(1.05);
          background: rgba(29, 185, 84, 1);
          box-shadow: 0 15px 50px rgba(29, 185, 84, 0.5);
        }

        .nav-button:active {
          transform: scale(0.95);
        }

        .nav-button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
          transform: scale(1);
        }
      `}</style>

      <div className="slide-container">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`slide-wrapper ${
              idx === currentSlide
                ? 'slide-active'
                : idx < currentSlide
                ? 'slide-prev'
                : 'slide-next'
            }`}
          >
            {slide}
          </div>
        ))}
      </div>

      {currentSlide > 0 && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            prevSlide();
          }}
          className="nav-button"
          style={{ left: '2rem', zIndex: 50 }}
          type="button"
        >
          <ChevronLeft className="w-6 h-6" />
          Back
        </button>
      )}

      {currentSlide < totalSlides - 1 && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            nextSlide();
          }}
          className="nav-button"
          style={{ right: '2rem', zIndex: 50 }}
          type="button"
        >
          Next
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {currentSlide === totalSlides - 1 && (
        <div className="fixed bottom-8 right-8 text-gray-400 text-lg animate-pulse" style={{ zIndex: 50 }}>
          Keep crushing it in 2026! 💪
        </div>
      )}

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2" style={{ zIndex: 50 }}>
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDirection(idx > currentSlide ? 'forward' : 'backward');
              setCurrentSlide(idx);
            }}
            className={`h-2 rounded-full transition-all cursor-pointer border-0 ${
              idx === currentSlide ? 'w-8 bg-green-500' : 'w-2 bg-gray-700 hover:bg-gray-500'
            }`}
            type="button"
          />
        ))}
      </div>
    </div>
  );
};

export default GymWrapped;