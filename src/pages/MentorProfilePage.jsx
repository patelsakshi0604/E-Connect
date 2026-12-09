import { useParams, Link } from 'react-router-dom';
import { MentorProfileHeader } from '../components/mentors/profile/MentorProfileHeader';
import { MentorStats } from '../components/mentors/profile/MentorStats';
import { MentorAbout } from '../components/mentors/profile/MentorAbout';
import { MentorReviews } from '../components/mentors/profile/MentorReviews';
import { MentorCard } from '../components/mentors/MentorCard';
import { getMentor, mentorsByCategory } from '../data/mentors';
import { NotFound } from './NotFound';

export function MentorProfilePage() {
  const { id } = useParams();
  const mentor = getMentor(id);

  if (!mentor) {
    return <NotFound title="Mentor not found" message="This mentor may have left E-Connect, or the link is wrong." />;
  }

  const similar = mentorsByCategory(mentor.category).filter((m) => m.id !== mentor.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <MentorProfileHeader mentor={mentor} />

      <div className="container mx-auto px-4 py-8">
        <MentorStats
          experience={mentor.experience}
          followers={mentor.followers}
          sessions={mentor.sessions}
          reviews={mentor.reviews}
        />
        <MentorAbout about={mentor.about} skills={mentor.skills} />
        <MentorReviews reviews={mentor.reviewsList} />

        {similar.length > 0 && (
          <section className="mt-12">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="text-2xl font-bold">Similar mentors</h2>
              <Link to={`/categories/${mentor.category}`} className="text-indigo-700 hover:underline">
                See all in this category
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similar.map((m) => <MentorCard key={m.id} {...m} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
