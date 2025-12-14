# Next.js CRUD Application

technical assessment from jobseeker company

## Features

### User Management

- View all users in a responsive grid layout
- Create new users with form validation
- Update existing user information
- Delete users with confirmation dialog
- Navigate to user's posts

### Post Management

- Select a user from dropdown to view their posts
- Display all posts for selected user
- Navigate back to users page

### Technical Features

- State management with Zustand
- API integration with Axios
- Form validation with Yup
- Responsive design for all screen sizes
- Toast notifications for user feedback
- Error handling and loading states

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Validation**: Yup

## Getting Started

### Installation

\`\`\`bash
npm install
\`\`\`

### Development

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000 in your browser.

### Build

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
├── app/
│ ├── layout.tsx
│ ├── page.tsx (User Management)
│ └── posts/
│ └── page.tsx (Posts Page)
├── components/
├── store/
│ ├── useUserStore.ts
│ └── usePostStore.ts
├── lib/
│ ├── axios.ts
│ └── validation.ts
└── types/
└── index.ts
\`\`\`

## API Endpoints

- **Users**: https://jsonplaceholder.typicode.com/users
- **Posts**: https://jsonplaceholder.typicode.com/users/{userId}/posts

## Usage

### Managing Users

1. View all users on the home page
2. Click "Add User" to create a new user
3. Click "Edit" on any user card to update their information
4. Click "Delete" to remove a user (with confirmation)
5. Click "View Posts" to see posts by that user

### Viewing Posts

1. Navigate to the Posts page via user card or navigation
2. Select a user from the dropdown menu
3. View all posts created by the selected user
4. Click "Back to Users" to return to user management

## Form Validation

User forms validate the following fields:

- Name (required, minimum 2 characters)
- Email (required, valid email format)
- Phone (required)
- Website (required, valid URL format)

## Notes

This application uses JSONPlaceholder API which simulates CRUD operations. Changes are not persisted on the server but are managed locally via Zustand state.
