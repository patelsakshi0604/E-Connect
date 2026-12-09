import { Laptop, Music, Briefcase, Sprout, Camera, Stethoscope, Shirt, Pencil } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { SmartImage } from '../common/SmartImage';
import { useAuth } from '../../context/AuthContext';
import { mentors } from '../../data/mentors';

const topics = [
  [Laptop, 'Tech', 'tech'], [Music, 'Music', 'music'], [Briefcase, 'Management', 'management'],
  [Sprout, 'Agriculture', 'agriculture'], [Camera, 'Photography', 'photography'],
  [Stethoscope, 'Medicine', 'medicine'], [Shirt, 'Fashion', 'fashion'], [Pencil, 'Writing', 'writing'],
];

/** "Get started in less than 1 minute" call-to-action band. */
export function Hero() {
  const { user, openAuth } = useAuth();

  return (
    <section className="py-20 bg-gradient-to-b from-white to-purple-50">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center -space-x-3 mb-6">
          {mentors.slice(0, 7).map((m) => (
            <SmartImage key={m.id} src={m.imageUrl} alt={m.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow" />
          ))}
        </div>
        <h2 className="text-4xl font-bold text-blue-900">Get started</h2>
        <p className="text-2xl text-blue-900 mb-8">in less than 1 minute today</p>
        {!user && <Button onClick={() => openAuth('signup')}>Sign up</Button>}

        <div className="mt-12 flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {topics.map(([Icon, label, slug]) => (
            <Link key={slug} to={`/categories/${slug}`}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 shadow-sm hover:border-emerald-400 hover:text-emerald-700 transition">
              <Icon className="h-5 w-5 text-emerald-500" />
              <span className="font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
