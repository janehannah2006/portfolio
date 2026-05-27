/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Recommendations from './components/Recommendations';
import Footer from './components/Footer';
import HomeIcon from './components/HomeIcon';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-indigo-100 selection:text-indigo-900 flex flex-col">
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between px-6 py-4 gap-4">
          <Header />
          <Navbar />
        </div>
      </div>
      
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4">
        {/* Column 1: About (4) + Skills (2) */}
        <div className="md:col-span-4 md:row-span-4">
          <About />
        </div>
        <div className="md:col-span-4 md:row-span-2">
          <Skills />
        </div>

        {/* Column 2: Recommendations + Form (6) */}
        <div className="md:col-span-4 md:row-span-6">
          <Recommendations />
        </div>

        {/* Column 3: Projects (4) + Spacer or something else (2) */}
        <div className="md:col-span-4 md:row-span-6">
          <Projects />
        </div>
      </main>
      
      <Footer />
      <HomeIcon />
    </div>
  );
}

