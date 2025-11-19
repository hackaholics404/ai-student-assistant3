import api from './api';
import Router from 'next/router';

export const login = async (email, password) => {
  const res = await api.post('/auth/login', { email, password });
  localStorage.setItem('token', res.data.token);
  Router.push('/dashboard');
};

export const signup = async (name, email, password) => {
  const res = await api.post('/auth/signup', { name, email, password });
  localStorage.setItem('token', res.data.token);
  Router.push('/dashboard');
};

export const logout = () => {
  localStorage.removeItem('token');
  Router.push('/auth/login');
};

export const isAuthenticated = () => !!localStorage.getItem('token');