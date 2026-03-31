# Todo App - Modern Task Manager

A modern, responsive, and fully functional To-Do List web application built with React.js. This app features a clean UI, dark mode support, drag-and-drop functionality, and persistent data storage.

## 🚀 Features

### Core Features
- ✅ Add new tasks with priority levels (Low, Medium, High)
- ✅ Edit existing tasks inline
- ✅ Delete tasks with confirmation
- ✅ Mark tasks as completed/uncompleted
- ✅ Filter tasks (All / Completed / Pending)
- ✅ Search tasks in real-time
- ✅ Task statistics dashboard

### Advanced Features
- 🌙 Dark mode and light mode toggle
- 💾 Local storage persistence (data survives refresh)
- 🎯 Drag and drop to reorder tasks
- 🔔 Toast notifications for all actions
- 📱 Fully responsive design (mobile, tablet, desktop)
- ✨ Smooth animations and transitions
- 🎨 Modern, professional UI with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React.js 18.2.0
- **Styling**: Tailwind CSS 3.3.0
- **Drag & Drop**: react-beautiful-dnd 13.1.1
- **Notifications**: react-hot-toast 2.4.1
- **Build Tool**: Create React App (react-scripts 5.0.1)

## 📁 Project Structure

```
todoapp/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js          # App header with theme toggle
│   │   ├── TaskInput.js       # Task input form with priority
│   │   ├── TaskItem.js        # Individual task component
│   │   ├── TaskList.js        # Task list with filtering
│   │   ├── SearchBar.js       # Search functionality
│   │   └── TaskStats.js       # Statistics dashboard
│   ├── App.js                 # Main app component
│   ├── index.js               # App entry point
│   └── index.css              # Global styles
├── package.json
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   # If you have the project files, navigate to the project directory
   cd todoapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
# or
yarn build
```

The build will be created in the `build` folder.

## 🎯 Usage Guide

### Adding Tasks
1. Type your task in the input field
2. Select priority level (Low, Medium, High)
3. Click "Add Task" or press Enter
4. Use quick add buttons for common tasks

### Managing Tasks
- **Edit**: Click the edit icon (pencil) to modify task text
- **Delete**: Click the delete icon (trash) to remove tasks
- **Complete**: Click the checkbox to mark tasks as completed
- **Reorder**: Drag tasks using the hamburger icon to reorder

### Filtering and Searching
- Use filter buttons to view All, Pending, or Completed tasks
- Use the search bar to find specific tasks
- Filters and search work together

### Dark Mode
- Click the moon/sun icon in the header to toggle between light and dark modes
- Your preference is saved and persists across sessions

### Statistics Dashboard
- View total tasks, completion rate, and priority breakdown
- Track your productivity with visual progress indicators

## 🎨 Features in Detail

### Priority System
- **High Priority**: Red border and badge
- **Medium Priority**: Yellow border and badge
- **Low Priority**: Green border and badge

### Animations
- Smooth fade-in for new tasks
- Slide animations for task additions
- Hover effects on all interactive elements
- Toast notifications for user feedback

### Data Persistence
- All tasks are automatically saved to browser's local storage
- Dark mode preference is saved
- Data survives browser refresh and restarts

### Responsive Design
- Mobile-first approach
- Adaptive layout for all screen sizes
- Touch-friendly interface elements

## 🔧 Customization

### Adding New Features
The app is built with modular components, making it easy to extend:

1. **New Components**: Add to `src/components/`
2. **Styling**: Modify `tailwind.config.js` and `src/index.css`
3. **State Management**: Extend state in `src/App.js`

### Theme Customization
- Modify colors in `tailwind.config.js`
- Update CSS variables in `src/index.css`
- Adjust component styling in individual component files

## 🐛 Troubleshooting

### Common Issues

1. **Dependencies not installing**
   ```bash
   # Clear npm cache
   npm cache clean --force
   # Delete node_modules and package-lock.json
   rm -rf node_modules package-lock.json
   # Reinstall
   npm install
   ```

2. **Build fails**
   - Ensure Node.js version is 14 or higher
   - Check for any syntax errors in component files
   - Verify all dependencies are properly installed

3. **Drag and drop not working**
   - Ensure `react-beautiful-dnd` is installed
   - Check browser console for any JavaScript errors

4. **Local storage not persisting**
   - Check if browser is in private/incognito mode
   - Ensure browser allows local storage

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- React.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- react-beautiful-dnd for drag and drop functionality
- react-hot-toast for beautiful notifications

---

**Happy Task Management! 🎉**
