import { BrandLogo } from '../common/BrandLogo';

export function Logo() {
  return (
    <div className="space-y-3">
      <BrandLogo />
      <p className="text-sm text-gray-600 max-w-md">
        Your trusted source to find highly-vetted mentors &amp; industry professionals to move your career ahead.
      </p>
    </div>
  );
}
