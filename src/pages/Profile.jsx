import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { userData, myMentors } from '../data/profileData';
import { mentors } from '../data/mentors';
import { ProfileHeader } from '../components/profile/ProfileHeader';
import { ProfileBio } from '../components/profile/ProfileBio';
import { ProfileExpertise } from '../components/profile/ProfileExpertise';
import { MentorsList } from '../components/profile/MentorsList';
import { useAuth } from '../context/AuthContext';

/** Shows the logged-in user's profile, or a sample profile with a prompt to log in. */
export function Profile() {
  const { user, following, openAuth } = useAuth();

  const followed = mentors.filter((m) => following.includes(`mentor-${m.id}`));
  const profile = user
    ? {
        name: user.name,
        role: user.role,
        title: [user.jobTitle, user.company].filter(Boolean).join(' at '),
        imageUrl: user.photo,
        verified: false,
        bio: user.goals || `${user.name.split(' ')[0]} joined E-Connect as a ${user.role} on ${new Date(user.joined).toLocaleDateString()}.`,
        expertise: user.category ? [user.category] : [],
      }
    : userData;

  return (
    <div className="min-h-screen bg-gray-50">
      {!user && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900">
          <div className="container mx-auto px-4 py-3 flex flex-wrap items-center gap-2 text-sm">
            <Info className="h-4 w-4" />
            This is a sample profile.
            <button onClick={() => openAuth('login')} className="font-semibold underline">Log in</button> or
            <button onClick={() => openAuth('signup')} className="font-semibold underline">sign up</button> to see your own.
          </div>
        </div>
      )}
      <ProfileHeader user={profile} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl">
          <ProfileBio bio={profile.bio} />
          {profile.expertise.length > 0 && <ProfileExpertise expertise={profile.expertise} />}
          {user ? (
            followed.length ? (
              <MentorsList mentors={followed} />
            ) : (
              <section className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                <h2 className="text-xl font-semibold mb-2">My Mentors</h2>
                <p className="text-gray-600 mb-4">You&apos;re not following any mentors yet.</p>
                <Link to="/mentors" className="text-indigo-700 font-medium hover:underline">Find a mentor to follow</Link>
              </section>
            )
          ) : (
            <MentorsList mentors={myMentors} />
          )}
        </div>
      </div>
    </div>
  );
}
