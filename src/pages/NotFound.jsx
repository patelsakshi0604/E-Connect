import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export function NotFound({ title = 'Page not found', message = "The page you're looking for doesn't exist or has moved." }) {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <Compass className="h-14 w-14 text-indigo-500 mx-auto mb-6" />
      <h1 className="text-3xl font-bold text-gray-900 mb-3">{title}</h1>
      <p className="text-gray-600 mb-8">{message}</p>
      <div className="flex gap-3 justify-center">
        <Link to="/" className="px-6 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700">Go home</Link>
        <Link to="/mentors" className="px-6 py-2 rounded-full border border-gray-300 hover:bg-gray-100">Browse mentors</Link>
      </div>
    </div>
  );
}

NotFound.propTypes = { title: PropTypes.string, message: PropTypes.string };
