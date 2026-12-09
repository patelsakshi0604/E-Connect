import PropTypes from 'prop-types';
import { Check, UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

/** Follow / Following toggle. Works inside cards that are links (it stops the link from opening). */
export function FollowButton({ id, className = '' }) {
  const { following, toggleFollow } = useAuth();
  const isFollowing = following.includes(id);

  const onClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFollow(id);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isFollowing}
      className={`flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium transition ${
        isFollowing
          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100'
          : 'bg-indigo-600 text-white hover:bg-indigo-700'
      } ${className}`}
    >
      {isFollowing ? <Check className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
      {isFollowing ? 'Following' : 'Follow'}
    </button>
  );
}

FollowButton.propTypes = { id: PropTypes.string.isRequired, className: PropTypes.string };
