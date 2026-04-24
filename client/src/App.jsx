import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ChatProvider } from './context/ChatContext';
import Navbar from './components/Navbar';
import VoxButton from './components/VoxButton';
import ChatDrawer from './components/ChatDrawer';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import VoterJourney from './pages/VoterJourney';
import Glossary from './pages/Glossary';
import Quiz from './pages/Quiz';
import HowVotesAreCounted from './pages/HowVotesAreCounted';
import KeyDates from './pages/KeyDates';
import MythsVsFacts from './pages/MythsVsFacts';
import NotFound from './pages/NotFound';

// Know Your Democracy pages
import KnowHub from './pages/india/KnowHub';
import RolesExplainer from './pages/india/RolesExplainer';
import ElectionHistory from './pages/india/ElectionHistory';
import PartiesExplorer from './pages/india/PartiesExplorer';
import PartyDetail from './pages/india/PartyDetail';
import LeadersDirectory from './pages/india/LeadersDirectory';
import SchemesDatabase from './pages/india/SchemesDatabase';
import ProtestsTimeline from './pages/india/ProtestsTimeline';
import StateDeepDive from './pages/india/StateDeepDive';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/journey" element={<VoterJourney />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/counting" element={<HowVotesAreCounted />} />
          <Route path="/dates" element={<KeyDates />} />
          <Route path="/myths" element={<MythsVsFacts />} />

          {/* Know Your Democracy */}
          <Route path="/know" element={<KnowHub />} />
          <Route path="/know/roles" element={<RolesExplainer />} />
          <Route path="/know/history" element={<ElectionHistory />} />
          <Route path="/know/parties" element={<PartiesExplorer />} />
          <Route path="/know/parties/:partyId" element={<PartyDetail />} />
          <Route path="/know/leaders" element={<LeadersDirectory />} />
          <Route path="/know/schemes" element={<SchemesDatabase />} />
          <Route path="/know/protests" element={<ProtestsTimeline />} />
          <Route path="/know/state/:stateName" element={<StateDeepDive />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <VoxButton />
      <ChatDrawer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ChatProvider>
        <AppRoutes />
      </ChatProvider>
    </BrowserRouter>
  );
}
