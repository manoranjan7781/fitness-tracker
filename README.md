# Fitness Tracker

A comprehensive single-page fitness tracking web application built with vanilla JavaScript, HTML, and CSS. Track your calories, daily steps, protein intake, bulk/cut progress, and workout sessions all in one place.

## Features

### 1. Calories Tracker
- Add food entries with calorie counts
- View daily total calories
- Track progress towards daily goal (default: 2000 kcal)
- Visual progress bar indicator
- View and delete previous entries

### 2. Daily Steps
- Log daily step count
- Track progress towards goal (default: 10,000 steps)
- Quick-add buttons (+1K, +2.5K, +5K steps)
- Visual progress bar indicator
- Update steps for any date

### 3. Protein Intake
- Add protein sources with amounts
- Calculate daily protein total
- Track progress towards goal (default: 150g)
- Visual progress bar indicator
- View and manage protein entries

### 4. Bulk/Cut Progress
- Log weight and body fat percentage
- Add notes for each entry
- View progress history in table format
- Track changes over time
- Delete previous entries

### 5. Workout Progress
- Log exercises with sets, reps, and weight
- View today's workout exercises
- Track exercise history over time
- See progress for each exercise
- Delete exercises from workouts

## Setup

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. No installation or build process required - it's ready to use!

## Usage

### Navigation
- Click on the tabs at the top to switch between different tracking sections
- Use the date selector to view or edit data for different dates
- Click "Today" to quickly jump back to today's date

### Adding Data
- Fill in the forms in each section to add new entries
- All data is automatically saved to your browser's localStorage
- Data persists across browser sessions

### Managing Entries
- Use the "Delete" button on any entry to remove it
- Data is filtered by the selected date
- Changes are saved immediately

## Data Storage

All data is stored locally in your browser's localStorage. This means:
- ✅ Your data stays private - it never leaves your device
- ✅ No account or login required
- ✅ Data persists across browser sessions
- ⚠️ Data is device/browser specific - it won't sync across devices
- ⚠️ Clearing browser data will delete your fitness data

## Browser Compatibility

This application works in all modern browsers that support:
- ES6 JavaScript features
- localStorage API
- CSS Grid and Flexbox

Tested and works on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Goals

Default daily goals:
- Calories: 2000 kcal
- Steps: 10,000 steps
- Protein: 150g

These goals are displayed in each section and can be used as targets for your fitness journey.

## Features Overview

- **Single-page application** - No page reloads needed
- **Responsive design** - Works on desktop, tablet, and mobile
- **Modern UI** - Clean, intuitive interface with smooth animations
- **Date selection** - Track and view data for any date
- **Progress visualization** - Visual progress bars and tables
- **Local storage** - All data stored locally in your browser

## File Structure

```
fitness-tracker/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # All JavaScript functionality
└── README.md       # This file
```

## License

Free to use and modify for personal or commercial projects.

## Contributing

Feel free to customize this fitness tracker to suit your needs. Some ideas for enhancements:
- Customizable daily goals
- Data export/import functionality
- Charts and graphs for progress visualization
- Exercise templates
- Meal planning features

Enjoy tracking your fitness journey! 💪



