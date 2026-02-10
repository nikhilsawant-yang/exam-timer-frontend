// ==================== START SCREEN ====================
function StartScreen() {
  const navigate = useNavigate();
  const [selectedExam, setSelectedExam] = useState('');
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');

  // Exams array - Mathematics is 120 minutes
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
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 pt-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            ⏱️ Exam Timer System
          </h1>
          <p className="text-xl text-gray-600">
            Professional Online Examination Platform
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Exam Selection */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Select Your Exam
              </h2>

              <div className="space-y-4">
                {exams.map((exam) => (
                  <div
                    key={exam.id}
                    onClick={() => setSelectedExam(exam.id)}
                    className={`p-5 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md ${
                      selectedExam == exam.id
                        ? 'border-blue-500 bg-blue-50 transform scale-[1.02]'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">
                          {exam.title}
                        </h3>
                        <div className="flex items-center mt-2 space-x-2">
                          <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-semibold rounded">
                            {exam.subject}
                          </span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">
                            {exam.total_marks} marks
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          {exam.duration_minutes}
                        </div>
                        <div className="text-sm text-gray-500">minutes</div>
                      </div>
                    </div>
                    <p className="mt-3 text-gray-600 text-sm">
                      {exam.instructions}
                    </p>
                    {selectedExam == exam.id && (
                      <div className="mt-4 text-green-600 text-sm">
                        ✓ Selected
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Student Info */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Student Information
              </h2>

              <form onSubmit={handleStart} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Student ID *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Enter your student ID"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                  />
                </div>

                {/* Exam Rules */}
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-5">
                  <h3 className="font-bold text-yellow-800 text-lg mb-3">
                    📋 Exam Rules & Instructions
                  </h3>
                  <ul className="space-y-2 text-yellow-700">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Do not refresh or close the browser during exam</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Time will be automatically submitted when expired</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Save your answers regularly using the Save button</span>
                    </li>
                  </ul>
                </div>

                {/* Selected Exam Preview */}
                {selectedExam && exams.find(e => e.id == selectedExam) && (
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-5">
                    <h3 className="font-bold text-blue-800 text-lg mb-3">
                      Selected Exam Preview
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium text-blue-700">Exam:</span>
                        <span className="text-blue-900">{exams.find(e => e.id == selectedExam).title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium text-blue-700">Duration:</span>
                        <span className="text-blue-900">{exams.find(e => e.id == selectedExam).duration_minutes} minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium text-blue-700">Subject:</span>
                        <span className="text-blue-900">{exams.find(e => e.id == selectedExam).subject}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Start Button */}
                <button
                  type="submit"
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                    !selectedExam || !name || !studentId
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-xl hover:scale-[1.02]'
                  }`}
                  disabled={!selectedExam || !name || !studentId}
                >
                  🚀 Start Exam Now
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-600">
          <p>© 2024 Exam Timer System v1.0 • Built with React & Express</p>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}