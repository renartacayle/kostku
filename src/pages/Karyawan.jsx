import React, { useState } from 'react';
import { 
  Users, 
  Calendar as CalendarIcon, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Camera, 
  MapPin,
  CheckCircle
} from 'lucide-react';
import StaffManagementCard from '../components/StaffManagementCard';
import StaffCalendarView from '../components/StaffCalendarView';
import OwnerNavBanner from '../components/OwnerNavBanner';
import { useTheme } from '../context/ThemeContext';

export default function Karyawan({ user }) {
  const { isLight } = useTheme();
  const [activeStaff, setActiveStaff] = useState(null);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '6rem' }}>
      
      {/* Persistent Shopee-style Owner Navigation Banner */}
      <OwnerNavBanner user={user} activeNav="karyawan" />

      {/* 1. Profil Karyawan Section */}
      <StaffManagementCard 
        user={user} 
        selectedStaffId={activeStaff?.id} 
        onSelectStaff={(staff) => setActiveStaff(staff)} 
      />

      {/* 2. Interactive Calendar View (Opens below when staff is clicked) */}
      {activeStaff ? (
        <StaffCalendarView 
          staff={activeStaff} 
          user={user} 
          onStaffUpdated={() => {}}
        />
      ) : (
        <div
          className="card glass-panel"
          style={{
            textAlign: 'center',
            padding: '2.5rem 1.5rem',
            background: isLight ? '#ffffff' : '#0e1726',
            color: isLight ? '#475569' : '#94a3b8',
            border: isLight ? '1px dashed rgba(15, 23, 42, 0.18)' : '1px dashed rgba(56, 189, 248, 0.25)',
            borderRadius: '18px',
            boxShadow: isLight ? '0 4px 16px rgba(15, 23, 42, 0.04)' : '0 10px 28px rgba(2, 6, 23, 0.4)'
          }}
        >
          <CalendarIcon size={38} color={isLight ? '#64748b' : '#38bdf8'} style={{ margin: '0 auto 8px' }} />
          <h4 style={{ margin: '0 0 4px', color: isLight ? '#0f172a' : '#f8fafc', fontWeight: 700 }}>
            Pilih Karyawan di Atas
          </h4>
          <p style={{ margin: 0, fontSize: '0.85rem' }}>
            Klik kartu karyawan atau tombol <strong>&quot;Buka Kalender&quot;</strong> di atas untuk melihat kalender absensi dan foto hasil tugas harian mereka.
          </p>
        </div>
      )}

    </div>
  );
}
