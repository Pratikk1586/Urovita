import React, { useState, useRef } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Treatments from './pages/Treatments';
import Facilities from './pages/Facilities';
import PatientCare from './pages/PatientCare';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import AppointmentModal from './components/AppointmentModal';
import ChatBubbleButton from './components/chat/ChatBubbleButton';
import ChatWidget from './components/chat/ChatWidget';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [hasOpenedChat, setHasOpenedChat] = useState(false);
  const chatTriggerRef = useRef(null);

  const handleOpenBooking = (treatmentSlug = '') => {
    setSelectedTreatment(treatmentSlug);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedTreatment('');
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        {/* Navigation Header */}
        <Header onBookAppointment={handleOpenBooking} />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  onBookAppointment={handleOpenBooking}
                  onSelectTreatment={setSelectedTreatment}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route
              path="/treatments"
              element={<Treatments onBookAppointment={handleOpenBooking} />}
            />
            <Route
              path="/treatments/:slug"
              element={<Treatments onBookAppointment={handleOpenBooking} />}
            />
            <Route
              path="/facilities"
              element={<Facilities onBookAppointment={handleOpenBooking} />}
            />
            <Route
              path="/patient-care"
              element={<PatientCare onBookAppointment={handleOpenBooking} />}
            />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Universal Footer */}
        <Footer onBookAppointment={handleOpenBooking} />

        {/* Global Appointment Booking Modal */}
        <AppointmentModal
          isOpen={isBookingOpen}
          onClose={handleCloseBooking}
          selectedTreatment={selectedTreatment}
        />

        {/* Floating Chatbot Widget */}
        <ChatBubbleButton
          ref={chatTriggerRef}
          onClick={() => setIsChatOpen(!isChatOpen)}
          isOpen={isChatOpen}
          hasOpened={hasOpenedChat}
          onOpen={() => setHasOpenedChat(true)}
        />
        <ChatWidget
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          triggerButtonRef={chatTriggerRef}
          hasOpened={hasOpenedChat}
        />
      </div>
    </Router>
  );
}

