import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SignupStudent() {
  const navigate = useNavigate();
  useEffect(() => navigate('/login'), []);
  return <div>Redirecting...</div>;
}
 