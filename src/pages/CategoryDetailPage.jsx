import { Link, useParams } from 'react-router-dom';
import { CategoryHero } from '../components/categories/CategoryHero';
import { MentorGrid } from '../components/mentors/MentorGrid';
import { categories } from '../data/categoryData';
import { mentorsByCategory } from '../data/mentors';
import { NotFound } from './NotFound';

export function CategoryDetailPage() {
  const { id } = useParams();
  const category = categories.find((c) => c.name.toLowerCase() === id?.toLowerCase());

  if (!category) {
    return <NotFound title="Category not found" message="We couldn't find that category." />;
  }

  const list = mentorsByCategory(category.name);

  return (
    <div className="min-h-screen bg-gray-50">
      <CategoryHero title={category.name} backgroundImage={`${category.image}?w=1600&auto=format&fit=crop`} />
      <div className="container mx-auto px-4 py-12">
        <p className="text-gray-600 mb-6">
          {category.count.toLocaleString()} mentors in {category.name} · showing featured mentors
        </p>
        {list.length ? (
          <MentorGrid mentors={list} />
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-700 mb-4">No featured mentors in {category.name} yet.</p>
            <Link to="/signup/mentor" className="text-indigo-700 font-medium hover:underline">
              Be the first: become a {category.name} mentor
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
