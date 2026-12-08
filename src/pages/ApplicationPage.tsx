import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import VisaApplicationPage from '../components/VisaApplicationPage';

export default function ApplicationPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onHomeClick={() => navigate('/')} />
      <VisaApplicationPage onBack={() => navigate('/')} />
    </div>
  );
}
