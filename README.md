# React Simple Note App

A modern, minimal note-taking application built with React and Vite. Features draggable note cards with smooth animations and a clean UI.

## Features

- 📝 **Draggable Notes**: Drag and drop note cards around the screen
- ✨ **Smooth Animations**: Framer Motion animations for a polished experience
- 🎨 **Modern UI**: Tailwind CSS styling with a dark theme
- ➕ **Add Notes**: Quickly add new notes with the add button
- ✅ **Task Status**: Mark notes as complete or in progress
- 📊 **Progress Tracking**: Visual progress indicators for tasks
- 🏷️ **Tags**: Color-coded tags for note organization

## Tech Stack

- **React 19**: UI library
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **React Icons**: Icon library

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-simple-note
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx              # Main app component
├── App.css              # App styles
├── main.jsx             # Entry point
├── index.css            # Global styles
└── components/
    ├── Background.jsx   # Background component
    ├── Foreground.jsx   # Notes container with add button
    └── Card.jsx         # Individual note card
```

## How to Use

1. **View Notes**: Notes are displayed as draggable cards
2. **Add a Note**: Click the blue **+** button (bottom-right) to create a new note
3. **Drag Notes**: Click and drag notes to rearrange them
4. **Note Details**: Each note shows content, size, date, and status

## Note Structure

```javascript
{
  id: number,
  content: string,
  size: string,
  date: string,
  taskdone: boolean,
  footer: {
    ischar: boolean,
    tag: string,
    tagColor: string
  }
}
```

## Styling

The app uses Tailwind CSS with a dark theme (zinc-800 background). Colors are customizable through the note's `footer.tagColor` property.

## Code Optimizations

- ✅ **State Management**: Converted to `useState` for proper state handling
- ✅ **Component Purity**: Uses `useState` for random progress values
- ✅ **Performance**: Optimized rendering with proper React hooks
- ✅ **Accessibility**: Added hover states and tooltips
- ✅ **Code Quality**: Clean component structure with comments

## Future Enhancements

- Delete notes functionality
- Edit existing notes
- Local storage persistence
- Search/filter notes
- Categories for organization
- Note export functionality

## License

MIT
