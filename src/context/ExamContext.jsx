import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const ExamContext = createContext();

export const useExam = () => useContext(ExamContext);

export const ExamProvider = ({ children }) => {
  const [exams, setExams] = useState([]);
  const [currentExam, setCurrentExam] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: '',
    studentId: '',
    email: ''
  });

  const API_BASE_URL = 'http://localhost:5000/api';

  const fetchExams = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/exams`);
      setExams(response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching exams:', error);
      // Fallback to sample data
      const sampleExams = [
        { id: 1, title: "Mathematics Final Exam", duration_minutes: 120, subject: "Math", instructions: "Answer all", total_marks: 100 },
        { id: 2, title: "Physics Midterm", duration_minutes: 90, subject: "Physics", instructions: "MCQs", total_marks: 75 },
        { id: 3, title: "Chemistry Quiz", duration_minutes: 60, subject: "Chemistry", instructions: "Show work", total_marks: 50 }
      ];
      setExams(sampleExams);
      return sampleExams;
    } finally {
      setIsLoading(false);
    }
  };

  const startExam = async (examId, userData) => {
    setIsLoading(true);
    try {
      // Get exam details
      const examResponse = await axios.get(`${API_BASE_URL}/exams/${examId}`);
      setCurrentExam(examResponse.data);
      
      // Set user info
      if (userData) {
        setUserInfo(userData);
      }

      // Create session (simulated)
      const sessionData = {
        session_id: Date.now(),
        exam_id: examId,
        user_data: userData,
        start_time: new Date().toISOString(),
        status: 'active'
      };
      
      setSessionId(sessionData.session_id);
      localStorage.setItem('exam_session', JSON.stringify(sessionData));
      
      return sessionData;
    } catch (error) {
      console.error('Error starting exam:', error);
      // Fallback
      const sessionData = {
        session_id: Date.now(),
        exam_id: examId,
        user_data: userData,
        start_time: new Date().toISOString(),
        status: 'active'
      };
      setSessionId(sessionData.session_id);
      localStorage.setItem('exam_session', JSON.stringify(sessionData));
      return sessionData;
    } finally {
      setIsLoading(false);
    }
  };

  const endExam = async () => {
    if (sessionId) {
      localStorage.removeItem('exam_session');
    }
    setSessionId(null);
    setCurrentExam(null);
  };

  const value = {
    exams,
    currentExam,
    sessionId,
    isLoading,
    userInfo,
    fetchExams,
    startExam,
    endExam,
    setUserInfo
  };

  return (
    <ExamContext.Provider value={value}>
      {children}
    </ExamContext.Provider>
  );
};