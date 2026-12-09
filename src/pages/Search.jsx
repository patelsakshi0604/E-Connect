import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { mentors } from '../data/mentors';
import { moguls } from '../data/mogulsData';
import { categories } from '../data/categoryData';
import { courses } from '../data/courseData';
import { MentorCard } from '../components/mentors/MentorCard';
import { SmartImage } from '../components/common/SmartImage';

const matches = (q, ...fields) => fields.filter(Boolean).join(' ').toLowerCase().includes(q);

export function Search() {
  const [params] = useSearchParams();
  const raw = params.get('q') ?? '';
  const q = raw.trim().toLowerCase();

  const foundMentors = q ? mentors.filter((m) => matches(q, m.name, m.title, m.location, m.category, m.skills.join(' '))) : [];
  const foundMoguls = q ? moguls.filter((m) => matches(q, m.name, m.title, m.location)) : [];
  const foundCategories = q ? categories.filter((c) => matches(q, c.name)) : [];
  const foundCourses = q ? courses.filter((c) => matches(q, c.title, c.instructor, c.university, c.description)) : [];
  const total = foundMentors.length + foundMoguls.length + foundCategories.length + foundCourses.length;

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-3xl font-bold mb-2">
        {q ? <>Results for &ldquo;{raw}&rdquo;</> : 'Search E-Connect'}
      </h1>
      <p className="text-gray-600 mb-10">
        {q ? `${total} result${total === 1 ? '' : 's'}` : 'Search for mentors, moguls, categories or courses using the search bar above.'}
      </p>

      {q && total === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <SearchIcon className="h-10 w-10 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-700 mb-2">No results found.</p>
          <p className="text-gray-500 text-sm">Try a name, a skill (e.g. &ldquo;design&rdquo;) or a category (e.g. &ldquo;music&rdquo;).</p>
        </div>
      )}

      {foundCategories.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Categories</h2>
          <div className="flex flex-wrap gap-3">
            {foundCategories.map((c) => (
              <Link key={c.name} to={`/categories/${c.name.toLowerCase()}`}
                className="px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100">{c.name}</Link>
            ))}
          </div>
        </section>
      )}

      {foundMentors.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Mentors</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {foundMentors.map((m) => <MentorCard key={m.id} {...m} />)}
          </div>
        </section>
      )}

      {foundMoguls.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Moguls</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {foundMoguls.map((m) => (
              <Link key={m.id} to={`/moguls/${m.id}`} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm hover:shadow-md">
                <SmartImage src={m.imageUrl} alt={m.name} className="w-12 h-12 rounded-full object-cover" />
                <div><p className="font-medium">{m.name}</p><p className="text-sm text-gray-500">{m.title}</p></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {foundCourses.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-4">Courses</h2>
          <ul className="bg-white rounded-xl border border-gray-200 divide-y">
            {foundCourses.map((c) => (
              <li key={c.title} className="p-4">
                <Link to="/learning" className="font-medium hover:text-indigo-700">{c.title}</Link>
                {c.instructor && <span className="text-gray-500"> · {c.instructor}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
