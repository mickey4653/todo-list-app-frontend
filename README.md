# Todo App Frontend

Modern Next.js application for managing tasks with beautiful UI and responsive design.

## Features

- **Modern UI**: Beautiful dark theme with gradient accents
- **Responsive Design**: Works on all screen sizes
- **Real-time Updates**: Optimistic UI updates for better UX
- **Type Safety**: Full TypeScript implementation
- **Modern Styling**: Tailwind CSS with custom design system

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- React Hooks
- Modern CSS features

## Prerequisites

- Node.js 18+
- Git
- Backend API running (see backend repo)

## Quick Start

### 1. Clone Repository
```bash
git clone <your-frontend-repo-url>
cd todo-app-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment
```bash
cp env.local.example .env.local
# Edit .env.local if you need to change the API URL
```

### 4. Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Home page
│   │   ├── create/            # Create task page
│   │   └── edit/[id]/         # Edit task page
│   ├── components/             # Reusable components
│   │   ├── TaskCard.tsx       # Individual task display
│   │   └── TaskForm.tsx       # Task creation/editing form
│   └── lib/                    # Utilities
│       └── api.ts             # API client functions
├── public/
│   └── icon/                  # SVG icons
└── tailwind.config.ts         # Tailwind configuration
```

## Pages

### Home Page (`/`)
- Display all tasks
- Task completion toggle
- Delete tasks
- Task summary (total/completed)
- Create task button

### Create Task (`/create`)
- Task title input
- Color selection (8 colors)
- Form validation

### Edit Task (`/edit/[id]`)
- Pre-filled form with existing data
- Update task details
- Same color selection

## Components

### TaskCard
- Displays individual task
- Checkbox for completion toggle
- Delete button
- Responsive design

### TaskForm
- Reusable form component
- Title input validation
- Color picker with visual feedback

## API Integration

The frontend communicates with the backend API:

- **Base URL**: Configurable via environment variable
- **Endpoints**: `/tasks` for CRUD operations
- **Error Handling**: Graceful error states
- **Loading States**: User feedback during operations

## Styling

### Design System
- **Colors**: Custom color palette defined in Tailwind config
- **Typography**: Consistent font weights and sizes
- **Spacing**: Systematic spacing scale
- **Responsive**: Mobile-first approach

### Key Classes
- `bg-body-background` - Main background
- `bg-header-background` - Header background
- `bg-button-bluedark` - Primary button color
- `text-text1`, `text-text2` - Text colors

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:4000` |

## Development

### Adding New Features
1. Create components in `src/components/`
2. Add pages in `src/app/`
3. Update API functions in `src/lib/api.ts`
4. Test responsiveness on different screen sizes

### Styling Guidelines
- Use Tailwind utility classes
- Follow the established color system
- Ensure mobile-first responsive design
- Maintain consistent spacing and typography

## Build & Deploy

### Production Build
```bash
npm run build
npm start
```

### Deployment Options
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Docker containers

## Troubleshooting

### Common Issues

**API Connection Errors**
- Ensure backend is running on correct port
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS settings on backend

**Build Errors**
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

**Styling Issues**
- Verify Tailwind CSS is properly configured
- Check if custom colors are defined in config
- Ensure PostCSS is configured correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of a job interview assessment.
