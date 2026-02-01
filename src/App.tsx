import React, { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import { LoginFormData } from './types/auth';
import './styles/LoginForm.css';

function App() {
  const handleLogin = async (data: LoginFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Add your actual login logic here
    console.log('Login attempt:', data);
    
    // Simulate success (remove this in production)
    // throw new Error('Invalid credentials');
  };

  const handleForgotPassword = () => {
    console.log('Navigate to forgot password');
    // Add navigation logic here
  };

  const handleSignUp = () => {
    console.log('Navigate to sign up');
    // Add navigation logic here
  };

  return (
    <LoginForm
      onSubmit={handleLogin}
      onForgotPassword={handleForgotPassword}
      onSignUp={handleSignUp}
    />
  );
}

export default App;
