# 🌱 Rooted - Christian Spiritual Growth Platform

**Grow deeper in faith. One step, one verse, one prayer at a time.**

Rooted is a comprehensive web application designed to help believers grow in their faith through guided Bible reading, prayer assistance, faith courses, and spiritual support.

## ✨ Features

### 📖 Guided Bible Reading
- Interactive Bible reader with verse-by-verse insights
- Simple explanations in modern language
- "What this shows about God" insights
- Practical life applications
- Reflection questions
- Note-taking and highlighting
- Multiple Bible translations

### 🙏 Prayer Helper
- Guided prayers for common situations:
  - Anxiety & Worry
  - Seeking Forgiveness
  - Expressing Gratitude
  - Seeking Guidance
  - Feeling Distant from God
  - Needing Strength
- Scripture-based prayer templates
- Personal prayer journaling

### 🎓 Faith Growth Courses
- **Who Is Jesus?** - 5-lesson introduction to Christ
- **How to Pray** - 4-lesson guide to prayer
- **Understanding Grace** - 4-lesson deep dive
- Structured lessons with scripture, reflection, and prayer
- Progress tracking

### 🌱 Beginner Mode
- Gentle introduction for brand-new believers
- Step-by-step guidance to start your journey
- Christian terminology glossary with simple explanations
- Recommended reading paths

### 🎧 Focus Music Player
- Background worship music for prayer and reflection
- Multiple mood options (Instrumental, Piano, Ambient)
- Persistent playback across pages
- Volume controls

### 📝 Spiritual Journal
- Save and organize verse notes
- Multiple highlight colors
- Prayer history
- Searchable and filterable

### 🆘 Emergency Support
- Quick-access "Need Help Right Now" button
- Immediate comforting scripture
- Situation-specific encouragement
- Guided prayers for difficult moments

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works great)

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd /Users/dylananderson/.gemini/antigravity/scratch/rooted
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Supabase:**
   - Create a new project at [supabase.com](https://supabase.com)
   - In your Supabase dashboard, go to SQL Editor
   - Run the schema from `lib/supabase-schema.sql`
   - Copy your project URL and anon key

4. **Configure environment variables:**
   - Edit `.env.local` and add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
rooted/
├── app/                      # Next.js app router pages
│   ├── page.tsx             # Landing page
│   ├── dashboard/           # User dashboard
│   ├── read/                # Bible reading page
│   ├── pray/                # Prayer helper page
│   ├── courses/             # Course library & lessons
│   ├── journal/             # Spiritual journal
│   ├── beginner/            # Beginner mode
│   └── auth/                # Authentication pages
├── components/              # React components
│   ├── Navigation.tsx       # Main navigation
│   ├── BibleReader.tsx      # Interactive Bible reader
│   ├── PrayerHelper.tsx     # Prayer assistance
│   ├── MusicPlayer.tsx      # Background music
│   └── EmergencySupport.tsx # Quick support modal
├── lib/                     # Utilities & integrations
│   ├── supabase.ts          # Supabase client
│   ├── bible-api.ts         # Bible API service
│   └── database.types.ts    # TypeScript types
└── data/                    # Static content
    ├── courses.json         # Course definitions
    ├── reading-paths.json   # Bible reading plans
    ├── prayer-templates.json# Prayer guides
    ├── glossary.json        # Christian terms
    └── devotionals.json     # Daily devotionals
```

## 🎨 Design System

Rooted features a peaceful, spiritual design with:
- **Color Palette**: Forest greens, warm golds, and soft neutrals
- **Typography**: Crimson Text (headings) + Inter (body)
- **Dark Mode**: Automatic support for peaceful nighttime reading
- **Responsive**: Mobile-first design that works beautifully on all devices
- **Animations**: Subtle, smooth transitions that enhance UX
- **Glassmorphism**: Modern translucent surfaces with backdrop blur

## 🔒 Authentication

Authentication is handled through Supabase Auth. Features include:
- Email/password signup and login
- Automatic profile creation
- Row Level Security (RLS) policies
- Session management

## 📊 Database Schema

### Main Tables:
- **profiles** - User information and preferences
- **reading_progress** - Track Bible reading paths
- **user_notes** - Verse highlights and notes
- **user_prayers** - Saved prayers
- **course_progress** - Course completion tracking
- **devotionals** - Daily devotional content

## 🌐 Deployment

### Deploying to Vercel

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables (Supabase URL & key)
   - Deploy!

3. **Custom Domain:**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

## 📖 Bible API

This project uses the [faith.tools Free Use Bible API](https://bible.helloao.org):
- 1000+ Bible translations
- No usage limits
- No API keys required
- No copyright restrictions

## 🎵 Adding Music

To add actual worship music:

1. Place audio files in `public/audio/`:
   - `instrumental.mp3`
   - `piano.mp3`
   - `ambient.mp3`

2. Update `MusicPlayer.tsx` to load the files

**Music Resources:**
- [FreeMusicArchive.org](https://freemusicarchive.org)
- [Purple Planet Music](https://www.purple-planet.com)
- License from Christian music providers

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Vanilla CSS with CSS Custom Properties
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Bible API**: faith.tools Free Use Bible API
- **Deployment**: Vercel (recommended)

## 📝 Content Management

All course content, devotionals, and prayer templates are stored in JSON files in the `data/` directory. You can easily customize or add content by editing these files.

## 🤝 Contributing

This is a personal spiritual growth platform. Feel free to:
- Customize for your own use
- Add new courses or reading paths
- Improve the design
- Add features you find helpful

## 📄 License

This project is open source and available for personal and non-commercial use.

## 🙏 Acknowledgments

- Bible content provided by faith.tools
- Inspired by believers worldwide seeking to grow deeper in their faith
- Built with love and prayer

## 📧 Support

For questions or issues:
1. Check the documentation above
2. Review the implementation plan in the brain directory
3. Consult Supabase and Next.js documentation

---

**May your roots grow deep in Christ. 🌱**

*"Rooted and built up in him, strengthened in the faith as you were taught, and overflowing with thankfulness." - Colossians 2:7*
