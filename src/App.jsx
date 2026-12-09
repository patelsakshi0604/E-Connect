import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Categories } from './pages/Categories';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { Moguls } from './pages/Moguls';
import { MogulProfilePage } from './pages/MogulProfilePage';
import { Mentors } from './pages/Mentors';
import { MentorProfilePage } from './pages/MentorProfilePage';
import { Mentees } from './pages/Mentees';
import { Services } from './pages/Services';
import { Learning } from './pages/Learning';
import { Blog } from './pages/Blog';
import { Profile } from './pages/Profile';
import { Search } from './pages/Search';
import { InfoPage } from './pages/InfoPage';
import { NotFound } from './pages/NotFound';
import { MentorSignUp } from './pages/signup/MentorSignUp';
import { MenteeSignUp } from './pages/signup/MenteeSignUp';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/categories/:id" element={<CategoryDetailPage />} />
            <Route path="/moguls" element={<Moguls />} />
            <Route path="/moguls/:id" element={<MogulProfilePage />} />
            <Route path="/mentors" element={<Mentors />} />
            <Route path="/mentors/:id" element={<MentorProfilePage />} />
            <Route path="/mentees" element={<Mentees />} />
            <Route path="/services" element={<Services />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/search" element={<Search />} />
            <Route path="/signup/mentor" element={<MentorSignUp />} />
            <Route path="/signup/mentee" element={<MenteeSignUp />} />
            {['/about', '/faqs', '/contact', '/privacy', '/terms'].map((path) => (
              <Route key={path} path={path} element={<InfoPage />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
