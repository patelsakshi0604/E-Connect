import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, CheckCircle2 } from 'lucide-react';
import { FormField } from './FormField';
import { FileUpload } from './FileUpload';
import { useAuth } from '../../../context/AuthContext';
import { categories } from '../../../data/categoryData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

const COPY = {
  mentor: {
    title: "Let's build your Mentor's Profile!",
    intro: [
      "Filling out the form only takes a couple of minutes. We'd love to learn about your background and why you'd like to become a mentor.",
      'By sending the form you agree to our code of conduct and the mentor agreement.',
    ],
    button: 'Create mentor profile',
  },
  mentee: {
    title: "Let's build your Mentee Profile!",
    intro: ["Tell us about yourself and what you're looking to learn. This helps us match you with the right mentor."],
    button: 'Create mentee profile',
  },
};

const EMPTY = {
  firstName: '', lastName: '', email: '', jobTitle: '', company: '', category: '',
  experience: '', goals: '', password: '', confirm: '', agree: false,
};

function validate(role, v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = 'Required';
  if (!v.lastName.trim()) e.lastName = 'Required';
  if (!EMAIL_RE.test(v.email)) e.email = 'Enter a valid email address';
  if (role === 'mentor') {
    if (!v.jobTitle.trim()) e.jobTitle = 'Required';
    if (!v.company.trim()) e.company = 'Required';
    if (!v.category) e.category = 'Choose a category';
    const years = Number(v.experience);
    if (v.experience === '' || !Number.isFinite(years) || years < 1 || years > 60) e.experience = 'Enter 1 to 60 years';
  } else if (v.goals.trim().length < 10) {
    e.goals = 'Tell us a little more (at least 10 characters)';
  }
  if (v.password.length < 8) e.password = 'At least 8 characters';
  if (v.confirm !== v.password) e.confirm = 'Passwords do not match';
  if (!v.agree) e.agree = 'Please accept to continue';
  return e;
}

/** Detailed sign-up form shared by /signup/mentor and /signup/mentee. */
export function ProfileSignUpForm({ role }) {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [photo, setPhoto] = useState(null);
  const [portfolio, setPortfolio] = useState('');
  const [formError, setFormError] = useState('');
  const [created, setCreated] = useState(null);
  const copy = COPY[role];

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  const onPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return setErrors((x) => ({ ...x, photo: 'Please choose an image file' }));
    if (file.size > MAX_PHOTO_BYTES) return setErrors((x) => ({ ...x, photo: 'Image must be under 2 MB' }));
    setErrors(({ photo: _ignored, ...rest }) => rest);
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(role, values);
    setErrors(found);
    setFormError('');
    if (Object.keys(found).length) {
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    try {
      const account = signUp({
        name: `${values.firstName.trim()} ${values.lastName.trim()}`,
        email: values.email,
        role,
        jobTitle: values.jobTitle.trim(),
        company: values.company.trim(),
        category: values.category,
        experience: values.experience ? Number(values.experience) : undefined,
        goals: values.goals.trim(),
        portfolio,
        photo: photo && photo.length < 700_000 ? photo : undefined,
      });
      setCreated(account);
      window.scrollTo(0, 0);
    } catch (err) {
      setFormError(err.message);
    }
  };

  if (created) {
    return (
      <div className="text-center py-10">
        <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Your {role} profile is ready, {values.firstName}!</h1>
        <p className="text-gray-600 mb-8">You&apos;re now logged in.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/profile" className="px-6 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700">View my profile</Link>
          <Link to="/mentors" className="px-6 py-2 rounded-full border border-gray-300 hover:bg-gray-50">Browse mentors</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <button type="button" onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
        <ArrowLeft className="h-5 w-5" /> Back
      </button>

      <div className="bg-[#F0F1F8] rounded-lg p-6 mb-8">
        <h1 className="text-2xl font-bold text-[#1a1a1a] mb-4">{copy.title}</h1>
        {copy.intro.map((p) => <p key={p} className="text-gray-600 mt-2 first:mt-0">{p}</p>)}
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-6">
        <div className="flex flex-col items-center">
          <label className="relative w-32 h-32 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center cursor-pointer group">
            {photo ? (
              <img src={photo} alt="Your profile" className="w-full h-full object-cover" />
            ) : (
              <span className="flex flex-col items-center text-gray-400 text-sm"><Camera className="h-7 w-7 mb-1" />Add photo</span>
            )}
            <span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
            <input type="file" accept="image/*" className="sr-only" onChange={onPhoto} aria-label="Profile photo" />
          </label>
          {errors.photo && <p className="text-sm text-red-600 mt-2">{errors.photo}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <FormField label="First name" autoComplete="given-name" {...field('firstName')} />
          <FormField label="Last name" autoComplete="family-name" {...field('lastName')} />
        </div>
        <FormField label="Email address" type="email" autoComplete="email" {...field('email')} />

        {role === 'mentor' ? (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Job title" autoComplete="organization-title" {...field('jobTitle')} />
              <FormField label="Company name" autoComplete="organization" {...field('company')} />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Category" as="select" {...field('category')}>
                <option value="">Select a category</option>
                {categories.map((c) => <option key={c.name} value={c.name.toLowerCase()}>{c.name}</option>)}
              </FormField>
              <FormField label="Years of experience" type="number" min="1" max="60" {...field('experience')} />
            </div>
            <FileUpload label="Upload portfolio (optional)" accept=".pdf,.doc,.docx"
              hint="PDF or Word document" onChange={(e) => setPortfolio(e.target.files[0]?.name ?? '')} />
          </>
        ) : (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Job title or school (optional)" {...field('jobTitle')} />
              <FormField label="Company (optional)" {...field('company')} />
            </div>
            <FormField label="What are you interested in learning?" as="textarea"
              placeholder="e.g. I want to move from marketing into UX design" {...field('goals')} />
          </>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <FormField label="Choose password" type="password" autoComplete="new-password"
            hint={errors.password ? undefined : 'At least 8 characters'} {...field('password')} />
          <FormField label="Confirm password" type="password" autoComplete="new-password" {...field('confirm')} />
        </div>

        <div>
          <label className="flex items-start gap-3 text-gray-700">
            <input type="checkbox" checked={values.agree} aria-invalid={Boolean(errors.agree)}
              onChange={(e) => setValues((v) => ({ ...v, agree: e.target.checked }))}
              className="mt-1 h-4 w-4 accent-indigo-600" />
            <span>I agree to the <Link to="/terms" className="text-indigo-700 hover:underline">terms of use</Link> and code of conduct.</span>
          </label>
          {errors.agree && <p className="text-sm text-red-600 mt-1">{errors.agree}</p>}
        </div>

        {formError && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{formError}</p>}

        <div className="flex justify-end">
          <button type="submit"
            className={`px-8 py-3 text-white rounded-lg font-medium transition ${
              role === 'mentor' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}>
            {copy.button}
          </button>
        </div>
      </form>
    </>
  );
}

ProfileSignUpForm.propTypes = { role: PropTypes.oneOf(['mentor', 'mentee']).isRequired };
