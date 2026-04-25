# Matcha Mazes - Human vs AI Maze Challenge

A React.js project showcasing an interactive maze game that compares human problem-solving with AI algorithms.

## Project Structure

```
AI Project/
├── src/
│   ├── components/
│   │   ├── MazeGrid.jsx      # Main maze grid component (11x14)
│   │   └── MazeGrid.css      # Styling for maze grid
│   ├── App.jsx               # Main app component
│   ├── App.css               # App styling
│   ├── index.js              # React entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── package.json              # Project dependencies
├── vite.config.js            # Vite configuration
└── .gitignore               # Git ignore rules
```

## Maze Grid Component

### Features
- **Dimensions**: 11 rows × 14 columns
- **Cell Types**: 
  - `0` = Empty path (white)
  - `1` = Wall (black)
- **Layout**: CSS Grid for responsive design
- **Styling**: Modern gradient background with hover effects
- **Interactivity**: Hover over cells to see coordinates

### Sample Maze Data
The component includes a built-in sample maze with walls and paths. You can customize by modifying the `mazeSampleData` array in `MazeGrid.jsx`.

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps
1. Navigate to project directory:
   ```bash
   cd "d:\semester-vi\AI Project"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Open browser to `http://localhost:3000`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Component Usage

```jsx
import MazeGrid from './components/MazeGrid';

function App() {
  return <MazeGrid />;
}
```

## Styling Details

- **Grid Gap**: 0px (seamless cells)
- **Cell Aspect Ratio**: 1:1 (perfect squares)
- **Responsive**: Adapts to mobile and desktop
- **Colors**: 
  - Walls: Black (#000)
  - Paths: White (#fff)
  - Background: Purple gradient

## Customization

To modify the maze:
1. Edit the `mazeSampleData` array in `MazeGrid.jsx`
2. Maintain the 11×14 structure
3. Use `0` for paths and `1` for walls

## Next Steps

- Implement maze generation algorithm
- Add player movement controls
- Integrate AI pathfinding algorithms
- Add comparison analytics
