import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MentorCard } from '../mentors/MentorCard';
import { topMentors } from '../../data/mentors';

export function TopMentors() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10 gap-4">
          <h2 className="text-3xl font-bold">Discover Top Mentors</h2>
          <Link to="/mentors" className="flex items-center gap-1 text-indigo-700 font-medium hover:underline shrink-0">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x">
          {topMentors.map((mentor) => (
            <div key={mentor.id} className="min-w-[260px] max-w-[260px] snap-start">
              <MentorCard {...mentor} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
