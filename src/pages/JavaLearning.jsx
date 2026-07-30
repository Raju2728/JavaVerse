import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import TopicViewer from '../components/TopicViewer/TopicViewer';
import { getTopic } from '../data/topics/index';
import { modules } from '../data/modules';
import { useApp } from '../context/AppContext';
import PageTransition from '../components/PageTransition';

export default function JavaLearning() {
  const { moduleId = '1', topicId = '1' } = useParams();
  const navigate = useNavigate();
  const { markTopicInProgress, addRecentTopic, setSidebarOpen } = useApp();

  const currentTopic = getTopic(moduleId, topicId);
  const currentModule = modules.find(m => m.id === parseInt(moduleId));

  // Auto-ensure sidebar is active on desktop view
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setSidebarOpen(true);
    }
  }, [setSidebarOpen]);

  useEffect(() => {
    if (currentTopic) {
      markTopicInProgress(currentTopic.moduleId, currentTopic.id);
      addRecentTopic(currentTopic.moduleId, currentTopic.id, currentTopic.title);
    }
  }, [moduleId, topicId, markTopicInProgress, addRecentTopic]);

  if (!currentTopic) return null;

  return (
    <PageTransition>
      <div className="learning-layout">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="learning-content min-w-0">
          <TopicViewer
            topic={currentTopic}
            totalTopicsInModule={currentModule?.topicCount || 10}
          />
        </main>
      </div>
    </PageTransition>
  );
}
