import React, { useState, useEffect } from 'react';
import roadmapData from '../assets/roadmapData.json';
import badgeImage from '../assets/badge.png';
import { useNavigate } from 'react-router-dom';

const Roadmap = () => {
  const [completedItems, setCompletedItems] = useState({});
  const [clickTimes, setClickTimes] = useState({});
  const [showBadgeDialog, setShowBadgeDialog] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedProgress = localStorage.getItem('completedItems');
    const storedClicks = localStorage.getItem('clickTimes');
    if (storedProgress) setCompletedItems(JSON.parse(storedProgress));
    if (storedClicks) setClickTimes(JSON.parse(storedClicks));
  }, []);

  useEffect(() => {
    localStorage.setItem('completedItems', JSON.stringify(completedItems));
  }, [completedItems]);

  useEffect(() => {
    localStorage.setItem('clickTimes', JSON.stringify(clickTimes));
  }, [clickTimes]);

  const totalResources = roadmapData.roadmap.phases.reduce(
    (acc, phase) => acc + phase.resources.slice(0, 6).length,
    0
  );

  const completedCount = Object.values(completedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalResources) * 100);

  const toggleCheckbox = (key) => {
    setCompletedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleLinkClick = (key) => {
    setClickTimes((prev) => ({
      ...prev,
      [key]: Date.now(),
    }));
  };

  const isCheckboxEnabled = (key) => {
    if (completedItems[key]) return true; // ✅ Already completed, allow toggle
    const clickedAt = clickTimes[key];
    if (!clickedAt) return false;
    const now = Date.now();
    return now - clickedAt >= 5 * 60 * 1000;
  };

  const handlePrintBadge = () => {
    const link = document.createElement('a');
    link.href = badgeImage;
    link.download = 'CareerGuru_Badge.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetProgress = () => {
    setCompletedItems({});
    setClickTimes({});
    localStorage.removeItem('completedItems');
    localStorage.removeItem('clickTimes');
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
        Your Personalized Roadmap
      </h1>

      <div className="mb-6">
        <div className="flex justify-between mb-1 text-sm font-medium text-gray-700">
          <span>Progress</span>
          <span>{progressPercent}% Completed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-indigo-600 h-4 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="text-right mb-10">
        <button
          onClick={handleResetProgress}
          className="text-sm text-red-600 border border-red-600 px-4 py-1 rounded hover:bg-red-50 transition"
        >
          🔄 Reset Progress
        </button>
      </div>

      {roadmapData.roadmap.phases.map((phase, phaseIndex) => (
        <div key={phaseIndex} className="mb-10">
          <h2 className="text-xl font-semibold text-indigo-700 mb-2">
            {phase.title}
          </h2>
          <p className="text-sm text-gray-500 mb-4">{phase.duration}</p>

          <ul className="space-y-4">
            {phase.resources.slice(0, 6).map((resource, resourceIndex) => {
              const key = `${phaseIndex}-${resourceIndex}`;
              return (
                <li
                  key={resourceIndex}
                  className="flex items-center justify-between bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={!!completedItems[key]}
                      disabled={!isCheckboxEnabled(key)}
                      onChange={() => toggleCheckbox(key)}
                      className="accent-indigo-600 w-5 h-5"
                    />
                    <div>
                      <p className="font-medium text-gray-800">{resource.title}</p>
                      <a
                        href={resource.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleLinkClick(key)}
                        className="text-sm text-indigo-500 hover:underline"
                      >
                        {resource.type}
                      </a>
                      {!isCheckboxEnabled(key) && clickTimes[key] && (
                        <p className="text-xs text-gray-400 mt-1">
                          ⏳ Wait 5 minutes after clicking to enable checkbox
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <div className="mt-12">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Next Steps</h3>
        <ul className="list-disc pl-5 text-gray-600 space-y-1">
          {roadmapData.roadmap.nextSteps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </div>

      {progressPercent === 100 && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setShowBadgeDialog(true)}
            className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
          >
            🎉 Generate Badge
          </button>
        </div>
      )}

      {showBadgeDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4">Congratulations!</h2>
            <img
              src={badgeImage}
              alt="CareerGuru Badge"
              className="w-40 mx-auto mb-4"
            />
            <div className="flex justify-center gap-4">
              <button
                onClick={handlePrintBadge}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
              >
                🖨️ Print Badge
              </button>
              <button
                onClick={() => navigate('/jobs')}
                className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
              >
                💼 Show Jobs
              </button>
            </div>
            <button
              onClick={() => setShowBadgeDialog(false)}
              className="mt-4 text-sm text-indigo-500 hover:underline"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roadmap;
