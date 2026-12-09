import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Button } from '../common/Button';
import { SmartImage } from '../common/SmartImage';
import { useAuth } from '../../context/AuthContext';
import { mentors } from '../../data/mentors';

const collage = ['2', '9', '11', '5', '10', '12'].map((id) => mentors.find((m) => m.id === id));

/** Home page hero: headline, call to action and a collage of real mentors. */
export function GetStarted() {
  const { user, openAuth } = useAuth();

  return (
    <section className="bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <p className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-6">
            Mentorship for every career
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-blue-900 leading-tight mb-6">
            Build the future <span className="text-indigo-600">together</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
            Connect with experienced mentors and industry leaders in tech, agriculture, music, medicine, fashion and more.
            Learn from people who have already walked the path.
          </p>
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            {user ? (
              <Link to="/mentors" className="px-8 py-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 font-medium">
                Find a mentor
              </Link>
            ) : (
              <Button onClick={() => openAuth('signup', 'mentee')}>Sign up, it&apos;s free</Button>
            )}
            <Link to="/signup/mentor"
              className="px-8 py-3 rounded-full border border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-medium">
              Become a mentor
            </Link>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
            {[['7,000+', 'mentors'], ['10', 'categories'], ['4.8', 'average rating']].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-2xl font-bold text-blue-900 flex items-center justify-center lg:justify-start gap-1">
                  {n}{l === 'average rating' && <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />}
                </dd>
                <p className="text-sm text-gray-500">{l}</p>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {collage.map((m, i) => (
            <Link key={m.id} to={`/mentors/${m.id}`}
              className={`group relative rounded-2xl overflow-hidden shadow-md ${i % 2 ? 'translate-y-6' : ''}`}>
              <SmartImage src={m.imageUrl} alt={m.name} className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition duration-300" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <p className="text-white text-sm font-semibold leading-tight">{m.name}</p>
                <p className="text-white/80 text-xs capitalize">{m.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
