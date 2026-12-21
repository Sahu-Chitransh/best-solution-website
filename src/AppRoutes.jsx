import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Admissions from './pages/Admissions';
import Testimonials from './pages/Testimonials';
import Results from './pages/Results';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import StarTest from './pages/StarTest';
import ProgramLanding from './pages/ProgramLanding';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import NotFound from './pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route
          path="/iit-jee-coaching-indore"
          element={<ProgramLanding slug="iit-jee-coaching-indore" />}
        />
        <Route
          path="/neet-coaching-indore"
          element={<ProgramLanding slug="neet-coaching-indore" />}
        />
        <Route
          path="/foundation-coaching-indore"
          element={<ProgramLanding slug="foundation-coaching-indore" />}
        />
        <Route
          path="/olympiad-coaching-indore"
          element={<ProgramLanding slug="olympiad-coaching-indore" />}
        />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/star-test" element={<StarTest />} />
        <Route path="/scholarship" element={<Navigate to="/star-test" replace />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/results" element={<Results />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
