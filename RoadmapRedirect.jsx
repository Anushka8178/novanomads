import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import FillForm from '../pages/FillForm'; // adjust path if needed
import { useAppContext } from '../context/AppContext';

const RoadmapRedirect = () => {
  const { navigate } = useAppContext();

  useEffect(() => {
    toast.info('Please fill out the form to generate your roadmap.');
    navigate('/form'); // ✅ This updates the URL
  }, []);

  return null; // We don't need to render FillForm here since /form will handle it
};

export default RoadmapRedirect;
