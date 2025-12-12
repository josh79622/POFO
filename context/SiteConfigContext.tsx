
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useLocation, matchPath } from 'react-router-dom';
import { SiteConfig } from '../types';
import { DEFAULT_SITE_CONFIG } from '../constants';
import { dataService } from '../services/data';

interface SiteConfigContextType {
  config: SiteConfig;
  refreshConfig: (userId?: string) => Promise<void>;
  isLoading: boolean;
  currentUserId: string | null;
  setCurrentUserId: (id: string | null) => void;
}

const SiteConfigContext = createContext<SiteConfigContextType | undefined>(undefined);

export const SiteConfigProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const location = useLocation();

  const refreshConfig = async (specificUserId?: string) => {
    const targetId = specificUserId || currentUserId;
    if (!targetId) {
      setConfig(DEFAULT_SITE_CONFIG);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const fetchedConfig = await dataService.getSiteConfig(targetId);
      setConfig(fetchedConfig);
    } catch (err) {
      console.error("Failed to load site config, using defaults", err);
      setConfig(DEFAULT_SITE_CONFIG);
    } finally {
      setIsLoading(false);
    }
  };

  // Effect: Monitor URL changes to detect if we are in a User Portfolio
  useEffect(() => {
    const path = location.pathname;
    
    // If we are on admin routes, do NOT automatically reset the user context.
    // The Admin component will handle setting the user ID upon authentication.
    if (path.startsWith('/admin')) {
        return;
    }

    const parts = path.split('/').filter(p => p);
    const reserved = ['admin', 'signup', 'login'];
    const potentialUser = parts[0];

    if (potentialUser && !reserved.includes(potentialUser)) {
      if (potentialUser !== currentUserId) {
        setCurrentUserId(potentialUser);
      }
    } else {
      if (currentUserId !== null) {
        setCurrentUserId(null); 
        setConfig(DEFAULT_SITE_CONFIG);
      }
    }
  }, [location.pathname]);

  // Fetch when currentUserId changes
  useEffect(() => {
    if (currentUserId) {
      refreshConfig(currentUserId);
    }
  }, [currentUserId]);

  return (
    <SiteConfigContext.Provider value={{ config, refreshConfig, isLoading, currentUserId, setCurrentUserId }}>
      {children}
    </SiteConfigContext.Provider>
  );
};

export const useSiteConfig = () => {
  const context = useContext(SiteConfigContext);
  if (!context) {
    throw new Error('useSiteConfig must be used within a SiteConfigProvider');
  }
  return context;
};
