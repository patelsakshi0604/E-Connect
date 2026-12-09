import { useMemo, useState } from 'react';
import { mentors } from '../data/mentors';
import { MentorGrid } from '../components/mentors/MentorGrid';

const categories = ['all', ...new Set(mentors.map((m) => m.category))];
const SORTS = {
  popular: (a, b) => b.followers - a.followers,
  rating: (a, b) => b.rating - a.rating,
  experience: (a, b) => b.experience - a.experience,
};

export function Mentors() {
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('popular');

  const shown = useMemo(
    () => mentors.filter((m) => category === 'all' || m.category === category).sort(SORTS[sort]),
    [category, sort],
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Discover Top Mentors</h1>
          <p className="text-gray-600 text-lg">Connect with industry experts who can guide you on your journey</p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => setCategory(c)} aria-pressed={category === c}
                className={`px-4 py-1.5 rounded-full text-sm capitalize border transition ${
                  category === c ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'
                }`}>
                {c}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-600 shrink-0">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-1.5 bg-white">
              <option value="popular">Most followed</option>
              <option value="rating">Highest rated</option>
              <option value="experience">Most experienced</option>
            </select>
          </label>
        </div>

        <p className="text-sm text-gray-500 mb-4">{shown.length} mentor{shown.length === 1 ? '' : 's'}</p>
        <MentorGrid mentors={shown} />
      </div>
    </div>
  );
}
