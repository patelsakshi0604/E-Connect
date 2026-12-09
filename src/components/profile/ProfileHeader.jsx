import PropTypes from 'prop-types';
import { BadgeCheck, MapPin } from 'lucide-react';
import { SmartImage } from '../common/SmartImage';

export function ProfileHeader({ user }) {
  return (
    <div className="relative bg-white border-b border-gray-100">
      <div className="h-40 bg-gradient-to-r from-emerald-200 via-teal-100 to-indigo-200" />
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-16 pb-6">
          <SmartImage
            src={user.imageUrl}
            alt={user.name}
            className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-md shrink-0"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">{user.name}</h1>
              {user.verified && <BadgeCheck className="h-5 w-5 text-emerald-500" aria-label="Verified" />}
              {user.role && (
                <span className="text-xs capitalize px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">{user.role}</span>
              )}
            </div>
            {user.title && <p className="text-gray-600">{user.title}</p>}
            {user.location && (
              <p className="text-sm text-gray-500 flex items-center gap-1"><MapPin className="h-4 w-4" />{user.location}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

ProfileHeader.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    title: PropTypes.string,
    location: PropTypes.string,
    imageUrl: PropTypes.string,
    verified: PropTypes.bool,
    role: PropTypes.string,
  }).isRequired,
};
