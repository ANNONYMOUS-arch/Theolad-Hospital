import React, {createContext, useContext, useEffect, useState} from 'react';
import {defaultHospitalConfig, HospitalConfig} from '../data/hospitalConfig';

interface HospitalContextValue {
  config: HospitalConfig;
  updateAddress: (street: string) => void;
  setWhatsappConfirmed: (confirmed: boolean) => void;
  setHoursConfirmed: (confirmed: boolean) => void;
  setOfficialEmail: (email: string | null) => void;
  resetDefaults: () => void;
  isReviewModalOpen: boolean;
  setReviewModalOpen: (open: boolean) => void;
}

const STORAGE_KEY = 'theolad_hospital_review_config_v1';

const HospitalContext = createContext<HospitalContextValue | undefined>(undefined);

export function HospitalProvider({children}: {children: React.ReactNode}) {
  const [config, setConfig] = useState<HospitalConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<HospitalConfig>;
        return {
          ...defaultHospitalConfig,
          ...parsed,
          address: {
            ...defaultHospitalConfig.address,
            ...(parsed.address ?? {}),
          },
          openingHours: {
            ...defaultHospitalConfig.openingHours,
            ...(parsed.openingHours ?? {}),
          },
        };
      }
    } catch {
      // Fall back safely to default config
    }
    return defaultHospitalConfig;
  });

  const [isReviewModalOpen, setReviewModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [config]);

  const updateAddress = (street: string) => {
    const trimmed = street.trim();
    if (!trimmed) return;
    setConfig((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        street: trimmed,
        full: `${trimmed}, ${prev.address.locality} ${prev.address.postalCode}, ${prev.address.country}`,
      },
    }));
  };

  const setWhatsappConfirmed = (confirmed: boolean) => {
    setConfig((prev) => ({
      ...prev,
      whatsappConfirmed: confirmed,
    }));
  };

  const setHoursConfirmed = (confirmed: boolean) => {
    setConfig((prev) => ({
      ...prev,
      openingHours: {
        ...prev.openingHours,
        isProvisional: !confirmed,
        listedLabel: confirmed ? 'Open 24 hours (Confirmed)' : 'Listed as open 24 hours',
      },
    }));
  };

  const setOfficialEmail = (email: string | null) => {
    const clean = email ? email.trim() : null;
    setConfig((prev) => ({
      ...prev,
      officialEmail: clean && clean.length > 0 ? clean : null,
    }));
  };

  const resetDefaults = () => {
    setConfig(defaultHospitalConfig);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <HospitalContext.Provider
      value={{
        config,
        updateAddress,
        setWhatsappConfirmed,
        setHoursConfirmed,
        setOfficialEmail,
        resetDefaults,
        isReviewModalOpen,
        setReviewModalOpen,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospitalConfig() {
  const ctx = useContext(HospitalContext);
  if (!ctx) {
    throw new Error('useHospitalConfig must be used inside HospitalProvider');
  }
  return ctx;
}
