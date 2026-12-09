import { ProfileSignUpForm } from '../../components/auth/forms/ProfileSignUpForm';

export function MenteeSignUp() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-8">
          <ProfileSignUpForm role="mentee" />
        </div>
      </div>
    </div>
  );
}
