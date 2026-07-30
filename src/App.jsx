import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header/Header';
import Search from './components/Search';
import Home from './pages/Home';
import JavaLearning from './pages/JavaLearning';
import Playground from './pages/Playground';
import Projects from './pages/Projects';
import Interview from './pages/Interview';
import Progress from './pages/Progress';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Header />
        <Search />
        <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Navigate to="/learn/1/1" replace />} />
            <Route path="/learn/:moduleId" element={<Navigate to="/learn/:moduleId/1" replace />} />
            <Route path="/learn/:moduleId/:topicId" element={<JavaLearning />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </AppProvider>
    </BrowserRouter>
  );
}
