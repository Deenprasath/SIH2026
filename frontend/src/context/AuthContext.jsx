import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export const DEMO_ROLES = {
  USER: {
    role: 'USER',
    name: 'Deenprasath',
    did: 'did:secureid:user:12345',
    title: 'Citizen & Identity Holder',
    email: 'deenprasath@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    institution: 'Sathyabama Institute (Alumnus)'
  },
  ISSUER: {
    role: 'ISSUER',
    name: 'Sathyabama Institute of Science and Technology',
    did: 'did:secureid:issuer:sathyabama',
    title: 'Accredited Issuing Authority',
    email: 'registrar@sathyabama.ac.in',
    avatar: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150&auto=format&fit=crop&q=80',
    institution: 'Ministry of Education / NAAC A++'
  },
  VERIFIER: {
    role: 'VERIFIER',
    name: 'ABC Technologies',
    did: 'did:secureid:verifier:abc',
    title: 'Enterprise Verifier & Recruiter',
    email: 'hr-verify@abctech.com',
    avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80',
    institution: 'Enterprise HR / Compliance'
  }
};

export const AuthProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState('USER');
  const [currentUser, setCurrentUser] = useState(DEMO_ROLES.USER);
  const [blockchainHealth, setBlockchainHealth] = useState({ status: 'ONLINE', blockHeight: 1004 });

  useEffect(() => {
    setCurrentUser(DEMO_ROLES[currentRole]);
  }, [currentRole]);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const stats = await api.getBlockchainStats();
        if (stats?.stats) {
          setBlockchainHealth({
            status: stats.stats.networkStatus,
            blockHeight: stats.stats.blockHeight,
            totalTransactions: stats.stats.totalTransactions
          });
        }
      } catch (e) {
        console.warn('Backend not yet reachable, using local state.');
      }
    };
    fetchHealth();
    const interval = setInterval(fetchHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  const switchRole = (roleKey) => {
    if (DEMO_ROLES[roleKey]) {
      setCurrentRole(roleKey);
      setCurrentUser(DEMO_ROLES[roleKey]);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentRole,
        currentUser,
        switchRole,
        roles: DEMO_ROLES,
        blockchainHealth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
