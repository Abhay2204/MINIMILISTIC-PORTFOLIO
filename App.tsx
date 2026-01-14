import React, { Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Footer from './components/Footer';
import ExperienceEducation from './components/ExperienceEducation';
import Skills from './components/Skills';
import FeaturedProjectsSkeleton from './components/skeletons/FeaturedProjectsSkeleton';

// Lazy load the FeaturedProjects component
const FeaturedProjects = React.lazy(() => {
  return new Promise(resolve => {
    setTimeout(resolve, 1500);
  }).then(() => import('./components/FeaturedProjects'));
});

function App() {
  return (
    <div className="min-h-screen w-full bg-[#f8f8f8] font-sans text-charcoal selection:bg-black selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <ExperienceEducation />
        <Skills />
        
        {/* Suspense Boundary for Featured Projects */}
        <Suspense fallback={<FeaturedProjectsSkeleton />}>
          <FeaturedProjects />
        </Suspense>
        
        <Services />
      </main>
      <Footer />
    </div>
  );
}

export default App;