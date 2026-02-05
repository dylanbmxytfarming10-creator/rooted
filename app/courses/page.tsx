import Navigation from '@/components/Navigation';
import MusicPlayer from '@/components/MusicPlayer';
import EmergencySupport from '@/components/EmergencySupport';
import Link from 'next/link';
import courses from '@/data/courses.json';

export default function CoursesPage() {
    return (
        <>
            <Navigation />

            <main className="courses-page">
                <div className="container">
                    <div className="page-header">
                        <h1>🎓 Faith Growth Courses</h1>
                        <p>Short, simple courses to build your understanding of God and grow in faith</p>
                    </div>

                    <div className="courses-grid">
                        {courses.map((course) => (
                            <div key={course.id} className="course-card">
                                <div className="course-badge badge-course">
                                    {course.difficulty}
                                </div>

                                <h2>{course.title}</h2>
                                <p className="course-description">{course.description}</p>

                                <div className="course-meta">
                                    <span>📚 {course.lessons.length} Lessons</span>
                                </div>

                                <Link
                                    href={`/courses/${course.id}/${course.lessons[0].id}`}
                                    className="btn btn-primary"
                                >
                                    {course.id === 'who-is-jesus' ? 'Start Course' : 'Start Course'}
                                </Link>
                            </div>
                        ))}
                    </div>

                    <div className="beginner-cta card-elevated">
                        <h3>🌱 Brand New to Faith?</h3>
                        <p>Check out our special beginner mode designed just for you!</p>
                        <Link href="/beginner" className="btn btn-accent">
                            Start Beginner Mode →
                        </Link>
                    </div>
                </div>
            </main>

            <MusicPlayer />
            <EmergencySupport />

            <style jsx>{`
        .courses-page {
          padding: var(--space-8) 0 var(--space-20);
          min-height: 100vh;
        }

        .page-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .page-header h1 {
          font-size: var(--font-size-4xl);
          color: var(--color-course);
          margin-bottom: var(--space-3);
        }

        .page-header p {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          max-width: 700px;
          margin: 0 auto;
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: var(--space-6);
          margin-bottom: var(--space-12);
        }

        .course-card {
          background: var(--color-surface);
          backdrop-filter: blur(10px);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
          position: relative;
        }

        .course-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-2xl);
        }

        .course-badge {
          position: absolute;
          top: var(--space-6);
          right: var(--space-6);
        }

        .course-card h2 {
          font-size: var(--font-size-2xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-4);
        }

        .course-description {
          font-size: var(--font-size-base);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-6);
        }

        .course-meta {
          display: flex;
          gap: var(--space-4);
          margin-bottom: var(--space-6);
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
        }

        .beginner-cta {
          text-align: center;
          padding: var(--space-10);
          background: linear-gradient(135deg, 
            rgba(74, 124, 48, 0.1) 0%, 
            rgba(212, 175, 55, 0.1) 100%);
        }

        .beginner-cta h3 {
          font-size: var(--font-size-2xl);
          color: var(--color-primary-800);
          margin-bottom: var(--space-3);
        }

        .beginner-cta p {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-6);
        }

        @media (max-width: 768px) {
          .courses-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </>
    );
}
