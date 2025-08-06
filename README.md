# Angular Minesweeper 💣

A beautiful, modern implementation of the classic Minesweeper game built with Angular 17 following best practices and clean architecture principles.

## 🎮 Features

- **Classic Minesweeper Gameplay**: Find all mines without exploding them!
- **Multiple Difficulty Levels**: Beginner, Intermediate, and Expert modes
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Real-time Timer**: Track your solving time
- **Mine Counter**: Keep track of remaining mines
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Accessibility**: Full keyboard navigation and screen reader support
- **Clean Architecture**: Follows Angular best practices and SOLID principles

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd angular-minesweeper
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

## 🎯 How to Play

- **Left Click**: Reveal a cell
- **Right Click**: Flag/unflag a potential mine
- **Numbers**: Show how many mines are adjacent to that cell
- **Goal**: Find all mines without clicking on them to win!

## 🏗️ Project Structure

```
src/
├── app/
│   ├── core/                    # Core functionality
│   │   ├── models/              # Game models and interfaces
│   │   └── services/            # Game service with business logic
│   ├── features/                # Feature modules
│   │   └── game/
│   │       └── components/      # Game components
│   │           ├── game/        # Main game orchestrator
│   │           ├── game-board/  # Game board grid
│   │           └── game-controls/ # Game controls UI
│   ├── app.component.*          # Root component
│   └── main.ts                  # Application bootstrap
├── assets/                      # Static assets
├── styles.scss                  # Global styles
└── index.html                   # Main HTML file
```

## 🛠️ Technologies Used

- **Angular 17**: Latest Angular with standalone components
- **TypeScript**: Strict mode enabled for type safety
- **RxJS**: Reactive programming for state management
- **SCSS**: Enhanced CSS with variables and mixins
- **CSS Grid & Flexbox**: Modern layout techniques
- **CSS Animations**: Smooth transitions and effects

## 🎨 Design Features

- **Modern UI**: Clean, minimalist design with beautiful gradients
- **Responsive Layout**: Adapts to all screen sizes
- **Smooth Animations**: CSS transitions and keyframe animations
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Dark Mode Support**: Automatic dark mode detection
- **High Contrast Mode**: Enhanced visibility for accessibility
- **Reduced Motion**: Respects user preferences for motion

## 🧪 Architecture Highlights

### Clean Architecture
- **Domain Layer**: Game models and interfaces
- **Application Layer**: Game service with business logic
- **Presentation Layer**: Angular components and UI

### Angular Best Practices
- **Standalone Components**: Modern Angular approach
- **OnPush Change Detection**: Optimized performance
- **Reactive Forms**: Type-safe form handling
- **RxJS Patterns**: Proper subscription management
- **TypeScript Strict Mode**: Enhanced type safety
- **Accessibility**: Full a11y support

### Code Quality
- **Single Responsibility**: Each component has one purpose
- **DRY Principle**: No code duplication
- **Type Safety**: Comprehensive TypeScript typing
- **Error Handling**: Proper error boundaries
- **Memory Management**: Proper subscription cleanup

## 📱 Responsive Design

The game is fully responsive and works on:
- **Desktop**: Full-featured experience
- **Tablet**: Touch-optimized interface
- **Mobile**: Compact, mobile-friendly layout

## 🔧 Available Scripts

- `npm start`: Start development server
- `npm run build`: Build for production
- `npm test`: Run unit tests
- `npm run lint`: Lint code

## 🎯 Game Modes

- **Beginner**: 9×9 grid with 10 mines
- **Intermediate**: 16×16 grid with 40 mines
- **Expert**: 16×30 grid with 99 mines

## 🏆 Future Enhancements

- [ ] High score tracking
- [ ] Custom difficulty settings
- [ ] Sound effects
- [ ] Multiplayer mode
- [ ] Progressive Web App (PWA) support
- [ ] Advanced statistics

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using Angular 17 and modern web technologies.