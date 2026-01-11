# AI-Powered Digital School

A comprehensive educational platform designed for Pakistani students in Classes 1-10. This platform combines traditional learning with gamified quizzes, scholarships information, expert consultants, and study abroad guidance.

## Features

### 1. **Education Center**
- Complete curriculum for Classes 1-10
- Subjects aligned with Pakistani education system
- Interactive subject browsing
- Progression tracking

### 2. **Gaming Tests & Quizzes**
- Fun, gamified learning experience
- Multiple difficulty levels (Easy, Medium, Hard)
- Subject-wise quizzes
- Progress tracking and scoring

### 3. **Scholarships**
- Information about Pakistani scholarships (PEEF, Ehsaas, TCF)
- Eligibility criteria and deadlines
- Application guidelines
- Direct links to scholarship programs

### 4. **Expert Consultants**
- Connect with experienced education consultants
- Career planning guidance
- Study abroad consultation
- Scholarship application assistance

### 5. **Study Abroad Guide**
- Comprehensive guides for popular destinations
- Step-by-step application process
- Visa requirements and procedures
- Tips specifically for Pakistani students

### 6. **Mini School System**
- Student registration and enrollment
- Class-based curriculum
- Progress tracking
- Personalized dashboard

## Technology Stack

- **Framework**: Next.js 16.1.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Runtime**: Node.js

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd ai-digital-school
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

## Project Structure

```
ai-digital-school/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Landing page
│   ├── register/            # Student registration
│   ├── login/               # Login page
│   ├── dashboard/           # Student dashboard
│   ├── education/           # Education center
│   ├── quizzes/             # Gaming tests & quizzes
│   ├── scholarships/        # Scholarships info
│   ├── consultants/         # Consultants page
│   └── study-abroad/        # Study abroad guide
├── components/              # Reusable React components
│   ├── Navbar.tsx           # Navigation bar
│   ├── Footer.tsx           # Footer component
│   ├── Button.tsx           # Custom button
│   └── Card.tsx             # Card component
├── lib/                     # Utility functions and data
│   ├── utils.ts             # Helper functions
│   ├── types.ts             # TypeScript types
│   └── data.ts              # Mock data (subjects, quizzes, etc.)
└── public/                  # Static assets
```

## Key Pages

### Home Page (`/`)
- Platform overview
- Feature highlights
- Benefits for Pakistani students
- Call-to-action buttons

### Registration (`/register`)
- Student enrollment form
- Class selection (1-10)
- Age and basic information
- Creates student profile

### Login (`/login`)
- User authentication
- Access to personalized dashboard
- Demo mode for testing

### Dashboard (`/dashboard`)
- Personalized student overview
- Quick access to all features
- Progress tracking
- Subject list for enrolled class

### Education (`/education`)
- Browse subjects by class
- Pakistani curriculum-aligned content
- Subject details and descriptions

### Quizzes (`/quizzes`)
- Browse available quizzes
- Filter by difficulty
- Gaming-style testing
- Score tracking

### Scholarships (`/scholarships`)
- Pakistani scholarship opportunities
- Eligibility criteria
- Application deadlines
- Direct application links

### Consultants (`/consultants`)
- Expert consultant profiles
- Specializations and experience
- Booking consultation sessions
- Contact information

### Study Abroad (`/study-abroad`)
- Popular study destinations
- Application process guide
- Requirements and documentation
- Tips for Pakistani students

## Features for Pakistani Students

- **Localized Content**: All information tailored for Pakistani education system
- **Classes 1-10**: Complete coverage of primary and secondary education
- **Urdu & Islamiyat**: Includes subjects specific to Pakistani curriculum
- **Local Scholarships**: Focus on Pakistani scholarship opportunities
- **Study Abroad**: Guidance specifically for Pakistani students going abroad

## Development

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

## Demo Mode

The application currently runs in demo mode with:
- Local storage for student data
- Mock authentication
- Sample data for quizzes and scholarships
- No backend required

## Future Enhancements

- Backend integration with database
- Real authentication system
- Interactive quiz gameplay
- Video lessons for each subject
- Live consultant booking system
- Payment integration for consultations
- Real-time progress tracking
- Parent dashboard
- Teacher portal
- Mobile app version

## Contributing

This is an educational project. Feel free to:
- Add more subjects and quizzes
- Improve UI/UX
- Add new features
- Enhance responsiveness
- Add animations

## License

This project is created for educational purposes.

## Support

For questions or support, please refer to the documentation or contact the development team.

---

**Made with ❤️ for Pakistani Students**

Focus on Class 1-10 | Education | Gaming Tests | Scholarships | Study Abroad
