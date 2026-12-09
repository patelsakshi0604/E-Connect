import PropTypes from 'prop-types';
import { MapPin } from 'lucide-react';
import { SmartImage } from '../../common/SmartImage';
import { FollowButton } from '../../common/FollowButton';

export function MentorProfileHeader({ mentor }) {
  return (
    <div className="relative">
      {/* Cover Image - Using a mint/sage green background */}
      <div className="h-48 bg-gradient-to-r from-indigo-200 via-purple-200 to-emerald-200" />
      
      <div className="container mx-auto px-4">
        <div className="relative -mt-24 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Profile Image */}
            <SmartImage
              src={mentor.imageUrl}
              alt={mentor.name}
              className="w-32 h-32 rounded-xl object-cover border-4 border-white shadow-md"
            />
            
            {/* Profile Info */}
            <div className="flex-1 md:pt-24">
              <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                <div>
                  <h1 className="text-2xl font-bold">{mentor.name}</h1>
                  <p className="text-gray-600">{mentor.role} at {mentor.company}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-1"><MapPin className="h-4 w-4" />{mentor.location}</p>
                </div>
                
                <FollowButton id={`mentor-${mentor.id}`} className="px-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

MentorProfileHeader.propTypes = {
  mentor: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
  }).isRequired,
};