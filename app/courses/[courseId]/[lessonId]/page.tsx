import Navigation from '@/components/Navigation';
import MusicPlayer from '@/components/MusicPlayer';
import EmergencySupport from '@/components/EmergencySupport';
import Link from 'next/link';
import courses from '@/data/courses.json';

export default function CourseLessonPage({
    params,
}: {
    params: { courseId: string; lessonId: string };
}) {
    const course = courses.find((c) => c.id === params.courseId);
    const lesson = course?.lessons.find((l) => l.id === params.lessonId);

    if (!course || !lesson) {
        return <div>Course or lesson not found</div>;
    }

    const currentIndex = course.lessons.findIndex((l) => l.id === params.lessonId);
    const prevLesson = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
    const nextLesson = currentIndex < course.lessons.length - 1 ? course.lessons[currentIndex + 1] : null;

    return (
        <>
            <Navigation />

            <main className="lesson-page">
                <div className="container container-narrow">
                    <div className="breadcrumb">
                        <Link href="/courses">← Back to Courses</Link>
                        <span> / {course.title}</span>
                    </div>

                    <div className="lesson-header">
                        <span className="lesson-number">Lesson {currentIndex + 1} of {course.lessons.length}</span>
                        <h1>{lesson.title}</h1>
                    </div>

                    <div className="lesson-content">
                        <div className="content-section">
                            <h3>📖 Teaching</h3>
                            <p>{lesson.content}</p>
                        </div>

                        <div className="scripture-section">
                            <h3>✨ Scripture</h3>
                            <p className="scripture-ref">{lesson.scripture}</p>
                            {lesson.verses && lesson.verses.map((verse, i) => (
                                <p key={i} className="scripture-text">"{verse}"</p>
                            ))}
                        </div>

                        <div className="insights-section">
                            <h3>💡 Key Insights</h3>
                            <ul>
                                {lesson.insights?.map((insight, i) => (
                                    <li key={i}>{insight}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="reflection-section">
                            <h3>💭 Reflect</h3>
                            <p>{lesson.reflection}</p>
                            <textarea
                                className="textarea"
                                placeholder="Write your thoughts here..."
                            />
                        </div>

                        <div className="prayer-section">
                            <h3>🙏 Prayer</h3>
                            <p>{lesson.prayer}</p>
                        </div>
                    </div>

                    <div className="lesson-navigation">
                        {prevLesson ? (
                            <Link
                                href={`/courses/${course.id}/${prevLesson.id}`}
                                className="btn btn-secondary"
                            >
                                ← Previous Lesson
                            </Link>
                        ) : (
                            <div />
                        )}

                        {nextLesson ? (
                            <Link
                                href={`/courses/${course.id}/${nextLesson.id}`}
                                className="btn btn-primary"
                            >
                                Next Lesson →
                            </Link>
                        ) : (
                            <Link href="/courses" className="btn btn-accent">
                                Complete Course ✓
                            </Link>
                        )}
                    </div>
                </div>
            </main>

            <MusicPlayer />
            <EmergencySupport />

            <style jsx>{`
        .lesson-page {
          padding: var(--space-8) 0 var(--space-20);
          min-height: 100vh;
        }

        .breadcrumb {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin-bottom: var(--space-6);
        }

        .breadcrumb a {
          color: var(--color-primary-600);
        }

        .lesson-header {
          text-align: center;
          margin-bottom: var(--space-10);
        }

        .lesson-number {
          display: inline-block;
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          color: var(--color-accent-700);
          background: var(--color-accent-100);
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-full);
          margin-bottom: var(--space-4);
        }

        .lesson-header h1 {
          font-size: var(--font-size-4xl);
          color: var(--color-course);
          margin: 0;
        }

        .lesson-content {
          background: var(--color-surface);
          backdrop-filter: blur(10px);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
          margin-bottom: var(--space-8);
        }

        .content-section,
        .scripture-section,
        .insights-section,
        .reflection-section,
        .prayer-section {
          margin-bottom: var(--space-8);
          padding-bottom: var(--space-8);
          border-bottom: 1px solid var(--color-neutral-200);
        }

        .prayer-section {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }

        .content-section h3,
        .scripture-section h3,
        .insights-section h3,
        .reflection-section h3,
        .prayer-section h3 {
          font-size: var(--font-size-xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-4);
        }

        .content-section p,
        .reflection-section p,
        .prayer-section p {
          font-size: var(--font-size-base);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-primary);
        }

        .scripture-ref {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          color: var(--color-primary-600);
          margin-bottom: var(--space-3);
        }

        .scripture-text {
          font-family: var(--font-family-heading);
          font-size: var(--font-size-lg);
          font-style: italic;
          line-height: var(--line-height-relaxed);
          color: var(--color-text-primary);
          margin-bottom: var(--space-3);
        }

        .insights-section ul {
          list-style: none;
          padding: 0;
        }

        .insights-section li {
          position: relative;
          padding-left: var(--space-6);
          margin-bottom: var(--space-3);
          line-height: var(--line-height-relaxed);
        }

        .insights-section li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--color-primary-600);
          font-weight: var(--font-weight-bold);
        }

        .lesson-navigation {
          display: flex;
          justify-content: space-between;
          gap: var(--space-4);
        }

        @media (max-width: 768px) {
          .lesson-navigation {
            flex-direction: column;
          }
        }
      `}</style>
        </>
    );
}
