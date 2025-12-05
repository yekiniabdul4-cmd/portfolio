import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import SettingsModal from './components/SettingsModal';
import { mockProjects } from './data/mockProjects';
import { getSupabaseClient } from './lib/supabase';

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    const supabase = getSupabaseClient();

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (data && data.length > 0) {
          setProjects(data);
        } else {
          // Fallback to mock data if table is empty but connection exists
          setProjects(mockProjects);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
        // Fallback to mock data on error
        setProjects(mockProjects);
      }
    } else {
      // Use mock data if no Supabase keys
      setProjects(mockProjects);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <Layout onOpenSettings={() => setIsSettingsOpen(true)}>
      <Hero />
      <About />
      <Skills />
      <Projects projects={projects} loading={loading} />
      <Contact />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={fetchProjects}
      />
    </Layout>
  );
}

export default App;
