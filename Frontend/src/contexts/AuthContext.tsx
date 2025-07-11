import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  isEmailVerified: boolean;
  resumeUploaded: boolean;
  resumeAnalysis?: ResumeAnalysis;
  skills: string[];
  careerPath?: string;
}

interface ResumeAnalysis {
  score: number;
  missingFields: string[];
  suggestions: string[];
  strengths: string[];
  atsScore: number;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  verifyEmail: (token: string) => Promise<{ success: boolean; message: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  resetPassword: (token: string, newPassword: string) => Promise<{ success: boolean; message: string }>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ success: boolean; message: string }>;
  updateUser: (userData: Partial<User>) => void;
  analyzeResume: (file: File) => Promise<ResumeAnalysis>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const authStatus = localStorage.getItem('auth');
    const userData = localStorage.getItem('user');
    
    if (authStatus === 'true' && userData) {
      const parsedUser = JSON.parse(userData);
      if (parsedUser.isEmailVerified) {
        setIsAuthenticated(true);
        setUser(parsedUser);
      }
    }
  }, []);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: any) => u.email === email);
      
      if (!user) {
        return { success: false, message: 'User not found' };
      }
      
      if (user.password !== password) {
        return { success: false, message: 'Invalid password' };
      }
      
      if (!user.isEmailVerified) {
        // Skip email verification check
      }
      
      const userData = { ...user };
      delete userData.password;
      
      localStorage.setItem('auth', 'true');
      localStorage.setItem('user', JSON.stringify(userData));
      setIsAuthenticated(true);
      setUser(userData);
      
      return { success: true, message: 'Login successful' };
    } catch (error) {
      return { success: false, message: 'Login failed' };
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<{ success: boolean; message: string }> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (users.find((u: any) => u.email === email)) {
        return { success: false, message: 'Email already exists' };
      }
      
      const newUser = {
        id: generateId(),
        name,
        email,
        password,
        isEmailVerified: true,
        resumeUploaded: false,
        skills: [],
        createdAt: new Date().toISOString()
      };
      
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      // Auto login after signup
      const userData = { ...newUser };
      delete userData.password;
      
      localStorage.setItem('auth', 'true');
      localStorage.setItem('user', JSON.stringify(userData));
      setIsAuthenticated(true);
      setUser(userData);
      
      return { success: true, message: 'Account created successfully!' };
    } catch (error) {
      return { success: false, message: 'Signup failed' };
    }
  };

  const verifyEmail = async (token: string): Promise<{ success: boolean; message: string }> => {
    try {
      // For demo purposes, always return success
      return { success: true, message: 'Email verified successfully' };
    } catch (error) {
      return { success: false, message: 'Verification failed' };
    }
  };

  const forgotPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: any) => u.email === email);
      
      if (!user) {
        return { success: false, message: 'Email not found' };
      }
      
      const resetToken = generateId();
      localStorage.setItem(`reset_${email}`, resetToken);
      
      return { success: true, message: 'Password reset link sent to your email' };
    } catch (error) {
      return { success: false, message: 'Failed to send reset email' };
    }
  };

  const resetPassword = async (token: string, newPassword: string): Promise<{ success: boolean; message: string }> => {
    try {
      // In real app, verify token and update password
      return { success: true, message: 'Password reset successfully' };
    } catch (error) {
      return { success: false, message: 'Password reset failed' };
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string): Promise<{ success: boolean; message: string }> => {
    try {
      if (!user) return { success: false, message: 'User not found' };
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      
      if (users[userIndex].password !== currentPassword) {
        return { success: false, message: 'Current password is incorrect' };
      }
      
      users[userIndex].password = newPassword;
      localStorage.setItem('users', JSON.stringify(users));
      
      return { success: true, message: 'Password changed successfully' };
    } catch (error) {
      return { success: false, message: 'Password change failed' };
    }
  };

  const analyzeResume = async (file: File): Promise<ResumeAnalysis> => {
    // Simulate resume analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const analysis: ResumeAnalysis = {
      score: Math.floor(Math.random() * 40) + 60, // 60-100
      atsScore: Math.floor(Math.random() * 30) + 70, // 70-100
      missingFields: [],
      suggestions: [],
      strengths: []
    };
    
    // Random missing fields
    const possibleMissing = ['Professional Summary', 'Skills Section', 'Work Experience', 'Education', 'Projects', 'Certifications'];
    const missing = possibleMissing.filter(() => Math.random() < 0.3);
    analysis.missingFields = missing;
    
    // Suggestions based on missing fields
    if (missing.includes('Professional Summary')) {
      analysis.suggestions.push('Add a compelling professional summary at the top');
    }
    if (missing.includes('Skills Section')) {
      analysis.suggestions.push('Include a dedicated skills section with relevant technologies');
    }
    if (missing.includes('Projects')) {
      analysis.suggestions.push('Add personal or professional projects to showcase your work');
    }
    
    // Random strengths
    const possibleStrengths = ['Clear formatting', 'Good use of action verbs', 'Quantified achievements', 'Relevant experience'];
    analysis.strengths = possibleStrengths.filter(() => Math.random() < 0.6);
    
    return analysis;
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update in users array
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...userData };
        localStorage.setItem('users', JSON.stringify(users));
      }
    }
  };

  const logout = () => {
    localStorage.removeItem('auth');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      user, 
      login, 
      signup, 
      logout, 
      verifyEmail,
      forgotPassword,
      resetPassword,
      changePassword,
      updateUser,
      analyzeResume
    }}>
      {children}
    </AuthContext.Provider>
  );
};