import PropTypes from 'prop-types';
import { MapPin, Users, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SmartImage } from '../common/SmartImage';
import { FollowButton } from '../common/FollowButton';

export function MentorCard({ id, name, title, location, sessions, reviews, rating, experience, followers, imageUrl }) {
  return (
    <Link to={`/mentors/${id}`} className="block h-full group">
      <div className="bg-white rounded-xl shadow-sm group-hover:shadow-md transition overflow-hidden h-full flex flex-col">
        <SmartImage src={imageUrl} alt={name} className="w-full h-48 object-cover" />
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-semibold text-lg group-hover:text-indigo-700 transition">{name}</h3>
          <p className="text-gray-600 text-sm mb-3 min-h-[2.5rem]">{title}</p>

          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{location}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="text-center p-2 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500">Experience</p>
              <p className="font-semibold">{experience} years</p>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500">Followers</p>
              <p className="font-semibold">{followers.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 mb-4 mt-auto">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{sessions} sessions</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              <span>{rating ? `${rating} (${reviews})` : `${reviews} reviews`}</span>
            </div>
          </div>

          <FollowButton id={`mentor-${id}`} className="w-full" />
        </div>
      </div>
    </Link>
  );
}

MentorCard.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  sessions: PropTypes.number.isRequired,
  reviews: PropTypes.number.isRequired,
  rating: PropTypes.number,
  experience: PropTypes.number.isRequired,
  followers: PropTypes.number.isRequired,
  imageUrl: PropTypes.string.isRequired,
};
