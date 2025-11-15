
import React, { useState } from 'react';
import { Page, AssessmentAnswers } from './types';
import AssessmentWizard from './components/assessment/AssessmentWizard';
import CareerRecommendations from './components/career/CareerRecommendations';
import PersonalityAnalyzer from './components/analyzer/PersonalityAnalyzer';
import ResumeAnalyzer from './components/analyzer/ResumeAnalyzer';
import CareerChatbot from './components/chatbot/CareerChatbot';
import MarketTrends from './components/trends/MarketTrends';
import { HomeIcon, ChartBarIcon, DocumentTextIcon, UserCircleIcon, ChatBubbleLeftRightIcon, BriefcaseIcon, AcademicCapIcon, Bars3Icon, XMarkIcon } from './components/ui/Icons';
import AcademicAnalyzer from './components/analyzer/AcademicAnalyzer';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [assessmentResults, setAssessmentResults] = useState<AssessmentAnswers | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleAssessmentComplete = (answers: AssessmentAnswers) => {
    setAssessmentResults(answers);
    setCurrentPage(Page.Recommendations);
  };
  
  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <Home onStartAssessment={() => handlePageChange(Page.Assessment)} />;
      case Page.Assessment:
        return <AssessmentWizard onComplete={handleAssessmentComplete} />;
      case Page.Recommendations:
        return <CareerRecommendations assessmentAnswers={assessmentResults} />;
      case Page.PersonalityAnalyzer:
        return <PersonalityAnalyzer />;
      case Page.ResumeAnalyzer:
        return <ResumeAnalyzer />;
      case Page.AcademicAnalyzer:
        return <AcademicAnalyzer />;
      case Page.MarketTrends:
        return <MarketTrends />;
      case Page.Chatbot:
        return <CareerChatbot />;
      default:
        return <Home onStartAssessment={() => handlePageChange(Page.Assessment)} />;
    }
  };

  const NavItem: React.FC<{ page: Page; label: string; icon: React.ReactElement }> = ({ page, label, icon }) => (
    <li
      onClick={() => handlePageChange(page)}
      className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200 ${
        currentPage === page
          ? 'bg-blue-200 text-primary font-bold'
          : 'hover:bg-blue-100 text-gray-700'
      }`}
    >
      {icon}
      <span className="ml-3">{label}</span>
    </li>
  );

  const sidebarContent = (
    <>
      <h1 className="text-2xl font-bold text-primary p-4 mb-4">Career Navigator</h1>
      <ul className="space-y-2 px-2">
        <NavItem page={Page.Home} label="Home" icon={<HomeIcon />} />
        <NavItem page={Page.Assessment} label="Start Assessment" icon={<BriefcaseIcon />} />
        {assessmentResults && (
           <NavItem page={Page.Recommendations} label="Recommendations" icon={<ChartBarIcon />} />
        )}
        <li className="px-3 pt-4 pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">AI Analyzers</li>
        <NavItem page={Page.PersonalityAnalyzer} label="Personality Analyzer" icon={<UserCircleIcon />} />
        <NavItem page={Page.ResumeAnalyzer} label="Resume Analyzer" icon={<DocumentTextIcon />} />
        <NavItem page={Page.AcademicAnalyzer} label="Academic Analyzer" icon={<AcademicCapIcon />} />
        <li className="px-3 pt-4 pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tools & Insights</li>
        <NavItem page={Page.MarketTrends} label="Job Market Trends" icon={<ChartBarIcon />} />
        <NavItem page={Page.Chatbot} label="AI Career Advisor" icon={<ChatBubbleLeftRightIcon />} />
      </ul>
    </>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Toggle Button */}
      <button
        className="fixed top-4 left-4 z-30 p-3 bg-primary text-white rounded-full shadow-lg hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-all duration-300 ease-in-out transform hover:scale-110"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-label="Toggle Navigation Menu"
      >
        {isSidebarOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-20 w-64 bg-white shadow-xl transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out`}>
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

const Home: React.FC<{ onStartAssessment: () => void }> = ({ onStartAssessment }) => (
    <div className="text-center p-8 bg-white rounded-xl shadow-lg animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Welcome to the AI Career Guidance System</h1>
        <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">Discover your ideal career path with the power of AI. Our system analyzes your skills, interests, and personality to provide personalized recommendations and insights.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
            <FeatureCard title="Skill Assessment" description="Take our comprehensive assessment to identify your strengths and interests." icon={<BriefcaseIcon />} />
            <FeatureCard title="AI Recommendations" description="Receive data-driven career suggestions tailored specifically to you." icon={<ChartBarIcon />}/>
            <FeatureCard title="In-Depth Analysis" description="Use our AI tools to analyze your personality, resume, and academic performance." icon={<DocumentTextIcon />}/>
        </div>
        <button
            onClick={onStartAssessment}
            className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-secondary transition duration-300 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
            Find Your Future Career
        </button>
    </div>
);

// FIX: Updated 'icon' prop type to be more specific, resolving a TypeScript error.
const FeatureCard: React.FC<{title: string, description: string, icon: React.ReactElement<{ className?: string }>}> = ({title, description, icon}) => (
    <div className="bg-gray-100 p-6 rounded-lg text-left">
        <div className="text-primary mb-3">{React.cloneElement(icon, {className: "w-8 h-8"})}</div>
        <h3 className="font-bold text-xl mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);


export default App;
