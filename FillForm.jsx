import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';




const FillForm = () => {

    const {user,setShowUserLogin, setRoadmapData} = useAppContext();
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    educationLevel: '',
    currentCourse: '',
    graduationYear: '',
    skills: '',
    interests: '',
    careerGoal: '',
    preferredLearningStyle: '',
    availability: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.info('Please login or register first to generate your roadmap.');
      setShowUserLogin(true);
      return;
    }

    try {
      const res = await fetch('/api/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to generate roadmap');
      const personalizedRoadmap = await res.json();
      setRoadmapData(personalizedRoadmap);
      Cookies.set('roadmapData', JSON.stringify(personalizedRoadmap), { expires: 7 });
      navigate('/roadmap');
    } catch (err) {
      toast.error('Could not generate roadmap. Please try again.');
    }
  };

  return (
    <div className='mt-16'>
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg space-y-6 mt-30"
    >
      <h2 className="text-2xl font-semibold text-gray-800 text-center">
        Build Your Personalized Roadmap
      </h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
        required
      />

      <select
        name="educationLevel"
        value={formData.educationLevel}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
        required
      >
        <option value="">Select Education Level</option>
        <option value="High School">High School</option>
        <option value="Diploma">Diploma</option>
        <option value="Undergraduate">Undergraduate</option>
        <option value="Postgraduate">Postgraduate</option>
      </select>

      <input
        type="text"
        name="currentCourse"
        placeholder="Current Course (e.g., B.Tech CSE)"
        value={formData.currentCourse}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
      />

      <input
        type="text"
        name="graduationYear"
        placeholder="Expected Graduation Year"
        value={formData.graduationYear}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
      />

      <textarea
        name="skills"
        placeholder="List your technical and soft skills"
        value={formData.skills}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
        rows={3}
      />

      <textarea
        name="interests"
        placeholder="What topics or domains excite you? (e.g., AI, Web Dev, UI/UX)"
        value={formData.interests}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
        rows={3}
      />

      <textarea
        name="careerGoal"
        placeholder="Describe your short-term or long-term career goal"
        value={formData.careerGoal}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
        rows={3}
      />

      <select
        name="preferredLearningStyle"
        value={formData.preferredLearningStyle}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
      >
        <option value="">Preferred Learning Style</option>
        <option value="Visual">Visual (videos, diagrams)</option>
        <option value="Textual">Textual (articles, documentation)</option>
        <option value="Hands-on">Hands-on (projects, labs)</option>
        <option value="Mixed">Mixed</option>
      </select>

      <select
        name="availability"
        value={formData.availability}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded px-4 py-2"
      >
        <option value="">Weekly Availability</option>
        <option value="Less than 5 hours">Less than 5 hours</option>
        <option value="5–10 hours">5–10 hours</option>
        <option value="10–20 hours">10–20 hours</option>
        <option value="Full-time">Full-time</option>
      </select>

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
      >
        Generate My Roadmap
      </button>
    </form>
    </div>
  );
};

export default FillForm;
