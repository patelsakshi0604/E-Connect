import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Check, Users, CalendarDays } from 'lucide-react';
import { SmartImage } from '../common/SmartImage';
import { useAuth } from '../../context/AuthContext';

const img = (id) => `https://images.unsplash.com/photo-${id}?w=600&h=400&fit=crop&auto=format`;

const groups = [
  { id: 'tech-mentees', title: 'The Tech Mentees', description: 'Meet other people learning to code, design and build products.', members: 362, events: 8, image: img('1517694712202-14dd9538aa97') },
  { id: 'agri-founders', title: 'Agri Founders', description: 'Farmers and growers turning their passion into a business.', members: 148, events: 5, image: img('1464226184884-fa280b87c399') },
  { id: 'creative-writers', title: 'Creative Writers Circle', description: 'Share drafts, swap feedback and grow your writing portfolio.', members: 215, events: 12, image: img('1455390582262-044cdead277a') },
  { id: 'music-makers', title: 'Music Makers', description: 'Producers, singers and songwriters collaborating on new music.', members: 97, events: 6, image: img('1511379938547-c1f69419868d') },
];

function GroupCard({ id, title, description, members, events, image }) {
  const { joined, toggleJoin } = useAuth();
  const isMember = joined.includes(id);

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden h-full flex flex-col">
      <SmartImage src={image} alt={title} className="w-full h-40 object-cover" />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-600 mb-3 flex-1">{description}</p>
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span className="flex items-center gap-1"><Users className="h-4 w-4" />{members + (isMember ? 1 : 0)} members</span>
          <span className="flex items-center gap-1"><CalendarDays className="h-4 w-4" />{events} events</span>
        </div>
        <button type="button" onClick={() => toggleJoin(id)} aria-pressed={isMember}
          className={`mt-4 w-full px-4 py-2 rounded-full transition flex items-center justify-center gap-2 ${
            isMember ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-gray-900 text-white hover:bg-gray-700'
          }`}>
          {isMember && <Check className="h-4 w-4" />}{isMember ? 'Joined' : 'Join'}
        </button>
      </div>
    </div>
  );
}

GroupCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  members: PropTypes.number.isRequired,
  events: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
};

export function RecommendedGroups() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10">Groups You Might Like</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((group) => <GroupCard key={group.id} {...group} />)}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {[
            { title: 'Discover who’s who in your industry', cta: 'Explore moguls', to: '/moguls', image: img('1573497019940-1c28c88b4f3e') },
            { title: 'Meet the most influential mentors', cta: 'Browse categories', to: '/categories', image: img('1511632765486-a01980e01a18') },
          ].map((card) => (
            <div key={card.to} className="relative h-80 rounded-xl overflow-hidden">
              <SmartImage src={card.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white mb-4 max-w-xs">{card.title}</h3>
                <Link to={card.to} className="w-fit px-6 py-2 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition font-medium">
                  {card.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
