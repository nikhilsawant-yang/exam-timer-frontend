import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// ==================== START SCREEN ====================
function StartScreen() {
  const navigate = useNavigate();
  const [selectedExam, setSelectedExam] = useState('');
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');

  // FIXED: Mathematics is 120 MINUTES
  const exams = [
    { 
      id: 1, 
      title: 'Mathematics Final Exam', 
      duration_minutes: 120, // 120 MINUTES
      subject: 'Mathematics', 
      total_marks: 100,
      instructions: 'Answer all questions. Show your working. Calculators allowed.'
    },
    { 
      id: 2, 
      title: 'Physics Midterm', 
      duration_minutes: 90, 
      subject: 'Physics', 
      total_marks: 75,
      instructions: 'Multiple choice and problem solving questions.'
    },
    { 
      id: 3, 
      title: 'Chemistry Quiz', 
      duration_minutes: 60, 
      subject: 'Chemistry', 
      total_marks: 50,
      instructions: 'Periodic table provided. Show chemical equations.'
    }
  ];

  const handleStart = (e) => {
    e.preventDefault();
    
    if (!selectedExam) {
      toast.warning('Please select an exam');
      return;
    }
    
    if (!name.trim() || !studentId.trim()) {
      toast.warning('Please enter your name and student ID');
      return;
    }

    const selectedExamData = exams.find(e => e.id == selectedExam);
    
    // Store exam session
    const sessionData = {
      examId: selectedExam,
      exam: selectedExamData,
      student: { name, studentId },
      startTime: new Date().toISOString(),
      totalDurationSeconds: selectedExamData.duration_minutes * 60
    };
    
    localStorage.setItem('exam_session', JSON.stringify(sessionData));
    
    toast.success(`Starting ${selectedExamData.title}...`);
    setTimeout(() => {
      navigate(`/exam/${selectedExam}`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto mt-10">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
            ⏱️ Exam Timer System
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Mathematics Exam: 120 minutes (2 hours)
          </p>
          
          <form onSubmit={handleStart} className="space-y-6">
            {/* Exam Selection */}
            <div>
              <h2 className="text-xl font-bold mb-4">1. Select Exam</h2>
              <div className="space-y-3">
                {exams.map(exam => (
                  <div
                    key={exam.id}
                    onClick={() => setSelectedExam(exam.id)}
                    className={`p-4 border-2 rounded-xl cursor-pointer ${
                      selectedExam == exam.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-medium">{exam.title}</span>
                        <p className="text-sm text-gray-500">{exam.subject}</p>
                      </div>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">
                        {exam.duration_minutes} min • {exam.total_marks} marks
                      </span>
                    </div>
                    {exam.id === 1 && (
                      <div className="mt-2 text-sm text-green-600 font-semibold">
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Student Info */}
            <div>
              <h2 className="text-xl font-bold mb-4">2. Student Information</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name *"
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Student ID *"
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-bold rounded-xl hover:shadow-xl transition"
              disabled={!selectedExam || !name || !studentId}
            >
              🚀 Start Exam Now
            </button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

// ==================== EXAM TIMER ====================
function ExamTimer() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(null);
  const [answers, setAnswers] = useState(['', '', '']);
  const [examData, setExamData] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const savedSession = localStorage.getItem('exam_session');
    if (savedSession) {
      try {
        const data = JSON.parse(savedSession);
        console.log('Exam duration:', data.exam.duration_minutes, 'minutes');
        setExamData(data);
        setTimeLeft(data.exam.duration_minutes * 60);
      } catch (error) {
        navigate('/');
      }
    } else {
      navigate('/');
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [navigate]);

  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) {
      toast.error('Time is up!');
      setTimeout(() => {
        localStorage.removeItem('exam_session');
        navigate('/');
      }, 2000);
    }
  }, [timeLeft, navigate]);

  const formatTime = (seconds) => {
    if (seconds === null) return 'Loading...';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (timeLeft === null || !examData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600"></div>
          <p className="mt-6 text-gray-600 text-xl">Loading exam...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold">{examData.exam.title}</h1>
              <p className="text-gray-600">
                {examData.student.name} • ID: {examData.student.studentId}
              </p>
              <p className="text-green-600 font-semibold">
                Duration: {examData.exam.duration_minutes} minutes
              </p>
            </div>
            
            {/* Timer */}
            <div className="text-center px-8 py-6 bg-blue-100 rounded-2xl">
              <div className="text-4xl font-bold">{formatTime(timeLeft)}</div>
              <div className="text-sm text-gray-600 mt-1">Time Remaining</div>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Questions</h2>
          
          {[1, 2, 3].map((q, i) => (
            <div key={q} className="mb-8 last:mb-0">
              <h3 className="font-bold text-lg mb-2">Question {q} (20 marks)</h3>
              <textarea
                className="w-full h-40 border border-gray-300 rounded-lg p-3"
                placeholder="Your answer..."
                value={answers[i]}
                onChange={(e) => {
                  const newAnswers = [...answers];
                  newAnswers[i] = e.target.value;
                  setAnswers(newAnswers);
                }}
              />
            </div>
          ))}
          
          <div className="flex justify-between">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg"
            >
              Exit
            </button>
            <button
              onClick={() => {
                toast.success('Exam submitted!');
                localStorage.removeItem('exam_session');
                navigate('/');
              }}
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-bold"
            >
              Submit Exam
            </button>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

// ==================== MAIN APP ====================
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StartScreen />} />
        <Route path="/exam/:examId" element={<ExamTimer />} />
      </Routes>
    </Router>
  );
}

export default App;