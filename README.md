# Applicant Registration Form

A React form to capture one or more applicants with primary applicant nomination.

## Getting Started

```bash
npm install
npm start
```

The application will be available at `http://localhost:5173`

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hook Form** - Form state management
- **Zod** - Schema validation

## Features

- Add multiple applicants (minimum 1 required)
- Remove applicants (cannot remove the last one)
- Nominate primary applicant (exactly one required)
- Real-time validation with error messages
- Responsive design (mobile-friendly)
- Fixed footer with validation summary

## Assumptions Made

1. **Mobile number format**: Accepts international formats with 10+ digits (e.g., +61 400 123 456)
2. **Primary applicant**: First applicant is automatically set as primary
3. **Removing primary**: When removing the primary applicant, the first remaining applicant becomes primary
4. **Cannot uncheck primary**: User must select another applicant as primary instead of unchecking
5. **Form submission**: Currently logs to console and shows alert (no API integration)
6. **Name validation**: Minimum 2 characters for first and last name

## Design Decisions

### Why Card-Based Layout?
- Clear visual separation between applicants
- Better mobile responsiveness (stacks naturally)
- Space for inline validation errors
- Intuitive grouping of related fields

### Why Fixed Footer?
- Submit button always accessible
- Real-time validation feedback visible at all times
- Better UX for longer forms with multiple applicants

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

