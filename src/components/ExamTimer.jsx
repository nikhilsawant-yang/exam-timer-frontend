import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useExam } from '../context/ExamContext';

const ExamTimer = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const { currentExam, endExam, userInfo } = useExam();
  
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [answers, setAnswers] = useState({});

  // Sample questions
  const questions = [
    { id: 1, text: "Explain Newton's laws of motion.", marks: 20 },
    { id: 2, text: "Solve: x² - 5x + 6 = 0", marks: 15 },
    { id: 3, text: "Describe photosynthesis.", marks: 25 }
  ];

  // Initialize timer
  useEffect(() => {
    if (currentExam) {
      const durationInSeconds = currentExam.duration_minutes * 60;
      setTimeLeft(durationInSeconds);
      
      // Initialize answers
      const initialAnswers = {};
      questions.forEach(q => {
        initialAnswers[q.id] = '';
      });
      setAnswers(initialAnswers);
    }
  }, [currentExam]);

  // Timer logic
  useEffect(() => {
    let interval;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      handleTimeUp();
    }
    
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleTimeUp = async () => {
    setIsRunning(false);
    toast.error('⏰ Time is up! Auto-submitting...');
    
    setTimeout(() => {
      endExam();
      navigate('/');
      toast.info('Exam submitted successfully');
    }, 2000);
  };

  const handleSubmit = async () => {
    if (timeLeft > 0) {
      const confirm = window.confirm(`Submit exam? ${formatTime(timeLeft)} remaining.`);
      if (!confirm) return;
    }
    
    setIsRunning(false);
    toast.info('Submitting exam...');
    
    setTimeout(() => {
      endExam();
      navigate('/');
      toast.success('Exam submitted!');
    }, 1500);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentExam) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading exam...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {currentExam.title}
              </h1>
              <p className="text-gray-600">
                Student: {userInfo.name} | ID: {userInfo.studentId}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className={`text-center px-6 py-3 rounded-lg ${
                timeLeft <= 60 ? 'bg-red-100' : 'bg-gray-100'
              }`}>
                <div className="text-sm text-gray-600">Time Remaining</div>
                <div className={`text-3xl font-bold ${
                  timeLeft <= 60 ? 'text-red-600' : 'text-gray-800'
                }`}>
                  {formatTime(timeLeft)}
                </div>
              </div>
              
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
              >
                Submit Exam
              </button>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Questions</h2>
          
          <div className="space-y-6">
            {questions.map((q, index) => (
              <div key={q.id} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-lg mb-2">
                  Question {index + 1} ({q.marks} marks)
                </h3>
                <p className="text-gray-700 mb-4">{q.text}</p>
                <textarea
                  className="w-full h-40 border border-gray-300 rounded-lg p-3"
                  placeholder="Your answer..."
                  value={answers[q.id] || ''}
                  onChange={(e) => setAnswers({...answers, [q.id]: e.target.value})}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamTimer;