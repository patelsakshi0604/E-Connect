import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { SmartImage } from '../common/SmartImage';

export function CategoryCard({ Icon, name, count, image }) {
  return (
    <Link to={`/categories/${name.toLowerCase()}`} className="group block">
      <div className="bg-white rounded-xl shadow-sm group-hover:shadow-md transition overflow-hidden">
        <SmartImage src={`${image}?w=500&h=280&fit=crop&auto=format`} alt={name}
          className="w-full h-32 object-cover group-hover:scale-105 transition duration-300" />
        <div className="flex items-center gap-4 p-5">
          <Icon className="h-8 w-8 text-teal-500 shrink-0" />
          <div>
            <h3 className="font-semibold text-lg group-hover:text-indigo-700">{name}</h3>
            <p className="text-gray-600">{count.toLocaleString()} mentors</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

CategoryCard.propTypes = {
  Icon: PropTypes.elementType.isRequired,
  name: PropTypes.string.isRequired,
  count: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired
};