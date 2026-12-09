import { useLocation } from 'react-router-dom';
import { NotFound } from './NotFound';

const PAGES = {
  '/about': {
    title: 'About E-Connect',
    body: [
      'E-Connect connects mentees with experienced mentors and industry leaders ("moguls") across fields such as tech, agriculture, music, medicine and fashion.',
      'Mentees can discover mentors by category, follow them, join groups and learn through courses, articles and videos. Mentors can share their experience and grow their following.',
    ],
  },
  '/faqs': {
    title: 'Frequently asked questions',
    qa: [
      ['Is E-Connect free?', 'Creating an account and browsing mentors is free.'],
      ['How do I become a mentor?', 'Choose "Sign up", pick the Mentor tab, then fill in the detailed mentor form.'],
      ['How do I contact a mentor?', 'Open a mentor’s profile and follow them to get updates on their sessions.'],
    ],
  },
  '/contact': {
    title: 'Contact us',
    body: ['Questions or feedback? Email us at hello@e-connect.example and we’ll get back to you within two working days.'],
  },
  '/privacy': {
    title: 'Privacy policy',
    body: ['This is a demo project. Accounts you create are stored only in your own browser (localStorage) and are never sent to a server.'],
  },
  '/terms': {
    title: 'Terms of use',
    body: ['This is a student/demo project. Mentor profiles and reviews are sample data for demonstration purposes.'],
  },
};

export function InfoPage() {
  const page = PAGES[useLocation().pathname];
  if (!page) return <NotFound />;
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold text-blue-900 mb-8">{page.title}</h1>
      {page.body?.map((p) => <p key={p} className="text-gray-700 text-lg mb-4 leading-relaxed">{p}</p>)}
      {page.qa && (
        <div className="space-y-4">
          {page.qa.map(([q, a]) => (
            <details key={q} className="bg-white rounded-xl border border-gray-200 p-5 group">
              <summary className="font-semibold cursor-pointer text-gray-900">{q}</summary>
              <p className="text-gray-700 mt-3">{a}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
