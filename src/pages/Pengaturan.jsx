import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  User, 
  Lock, 
  Mail, 
  Phone, 
  Shield, 
  LogOut, 
  CheckCircle, 
  AlertCircle, 
  Save,
  Settings as SettingsIcon,
  Sparkles,
  Sun,
  Moon,
  Palette,
  Camera,
  Trash2,
  RefreshCw,
  Upload,
  CheckCircle2,
  X,
  Home,
  Building,
  Store,
  UserCheck,
  History,
  ArrowRight
} from 'lucide-react';
import { apiUpdateProfile, apiDeleteAccount, apiLeaveOwnership, apiTransferOwnership, apiGetOwnerStaff, apiGetOwnershipHistory } from '../services/api';
import { resolveEffectiveOwnerId } from '../utils/staffRole';
import { useTheme } from '../context/ThemeContext';

const Pengaturan = ({ user, onUpdateUser, onLogout }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabFromUrl = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabFromUrl === 'keamanan' ? 'keamanan' : tabFromUrl === 'tema' ? 'tema' : 'profil');
  const { theme, toggleTheme, setTheme, isLight, isDark } = useTheme();

  // User Profile Form State
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileEmail, setProfileEmail] = useState(user?.email || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profilePicture, setProfilePicture] = useState(user?.picture || '');
  const [profileRole, setProfileRole] = useState(user?.role || 'user');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const fileInputRef = useRef(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [profileMsg, setProfileMsg] = useState(null);
  const [showDeleteAccountBox, setShowDeleteAccountBox] = useState(false);
  const [deleteAccountConfirm, setDeleteAccountConfirm] = useState('');
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteAccountError, setDeleteAccountError] = useState('');
  const [showLeaveOwnerBox, setShowLeaveOwnerBox] = useState(false);
  const [leavingOwnership, setLeavingOwnership] = useState(false);
  const [leaveOwnerError, setLeaveOwnerError] = useState('');
  const [leaveOwnerSuccess, setLeaveOwnerSuccess] = useState('');
  const [successorCandidates, setSuccessorCandidates] = useState([]);
  const [loadingSuccessors, setLoadingSuccessors] = useState(false);
  const [selectedSuccessorId, setSelectedSuccessorId] = useState('');
  const [ownershipHistory, setOwnershipHistory] = useState([]);
  const [loadingOwnershipHistory, setLoadingOwnershipHistory] = useState(false);

  const loadOwnershipHistory = async () => {
    if (!user?.id) return;
    try {
      setLoadingOwnershipHistory(true);
      const ownerScopeId = resolveEffectiveOwnerId(user) || user.id;
      const list = await apiGetOwnershipHistory(user.id, ownerScopeId);
      setOwnershipHistory(Array.isArray(list) ? list : []);
    } catch {
      setOwnershipHistory([]);
    } finally {
      setLoadingOwnershipHistory(false);
    }
  };

  // Clean neutral referral code generator that NEVER uses user name or room number
  const getCleanRefCode = (u) => {
    let existing = u?.referralCode;
    if (existing && !existing.includes('OSCAR') && !existing.includes('122') && !existing.includes('ANAKKOST') && existing.startsWith('KOSTKU-')) {
      return existing;
    }
    const uid = String(u?.id || 'usr-1');
    let hash = 0;
    for (let i = 0; i < uid.length; i++) {
      hash = ((hash << 5) - hash) + uid.charCodeAt(i);
      hash |= 0;
    }
    const codeNum = Math.abs(hash % 9000) + 1000;
    return `KOSTKU-${codeNum}`;
  };

  const userRefCode = getCleanRefCode(user);
  const [referralCopied, setReferralCopied] = useState(false);

  const handleCopyReferral = () => {
    try {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(userRefCode);
      }
      setReferralCopied(true);
      setTimeout(() => setReferralCopied(false), 2000);
    } catch (_) {
      setReferralCopied(true);
      setTimeout(() => setReferralCopied(false), 2000);
    }
  };

  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfileEmail(user.email || '');
      setProfilePhone(user.phone || '');
      setProfilePicture(user.picture || '');
      setProfileRole(user.role || 'user');
    }
  }, [user]);

  useEffect(() => {
    if (tabFromUrl && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  useEffect(() => {
    if (
      activeTab === 'keamanan' &&
      user?.id &&
      ['owner', 'mitra', 'master', 'admin', 'staff', 'karyawan'].includes(String(user?.role || '').toLowerCase())
    ) {
      loadOwnershipHistory();
    }
  }, [activeTab, user?.id, user?.role, user?.ownerId]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // Helper to compress and downscale profile photo before sending
  const compressImage = (file, maxWidth = 400, maxHeight = 400, quality = 0.85) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > height) {
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handlePhotoFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setProfileMsg({ type: 'error', text: 'Format file tidak didukung. Harap pilih file gambar (JPG, PNG, atau WebP).' });
      return;
    }

    setUploadingPhoto(true);
    setProfileMsg(null);
    try {
      const compressedDataUrl = await compressImage(file, 400, 400, 0.85);
      setProfilePicture(compressedDataUrl);

      // Save directly to backend
      if (user?.id) {
        const res = await apiUpdateProfile({
          id: user.id,
          picture: compressedDataUrl
        });
        if (res?.user) {
          if (onUpdateUser) onUpdateUser(res.user);
          localStorage.setItem('kostUser', JSON.stringify(res.user));
          window.dispatchEvent(new CustomEvent('kostku_user_updated', { detail: res.user }));
          if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
            window.navigator.vibrate([40, 30, 40]);
          }
          setProfileMsg({ 
            type: 'success', 
            title: 'Foto Profil Diperbarui!',
            text: 'Foto profil baru Anda telah tersimpan dan langsung aktif di seluruh halaman KostKu.' 
          });
          setTimeout(() => setProfileMsg(null), 4000);
        }
      }
    } catch (err) {
      console.error('Error uploading profile picture:', err);
      setProfileMsg({ 
        type: 'error', 
        title: 'Gagal Mengunggah Foto',
        text: 'Gagal memproses foto profil: ' + (err.message || 'Error tidak diketahui') 
      });
    } finally {
      setUploadingPhoto(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleRemovePhoto = async () => {
    if (!user?.id) return;
    setUploadingPhoto(true);
    setProfileMsg(null);
    try {
      const res = await apiUpdateProfile({
        id: user.id,
        picture: ''
      });
      if (res?.user) {
        setProfilePicture('');
        if (onUpdateUser) onUpdateUser(res.user);
        localStorage.setItem('kostUser', JSON.stringify(res.user));
        window.dispatchEvent(new CustomEvent('kostku_user_updated', { detail: res.user }));
        setProfileMsg({ 
          type: 'success', 
          title: 'Foto Profil Dihapus',
          text: 'Foto profil dihapus (akun kembali menggunakan inisial nama).' 
        });
        setTimeout(() => setProfileMsg(null), 3500);
      }
    } catch (err) {
      console.error('Error removing profile picture:', err);
      setProfileMsg({ 
        type: 'error', 
        title: 'Gagal Menghapus Foto',
        text: 'Gagal menghapus foto profil' 
      });
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e?.preventDefault();
    if (!profileName.trim()) {
      setProfileMsg({ 
        type: 'error', 
        title: 'Data Belum Lengkap',
        text: 'Nama lengkap tidak boleh kosong' 
      });
      return;
    }
    if (newPassword && newPassword !== confirmPassword) {
      setProfileMsg({ 
        type: 'error', 
        title: 'Kata Sandi Tidak Cocok',
        text: 'Konfirmasi kata sandi baru tidak cocok' 
      });
      return;
    }
    if (newPassword && newPassword.length < 6) {
      setProfileMsg({ 
        type: 'error', 
        title: 'Kata Sandi Terlalu Pendek',
        text: 'Kata sandi baru minimal 6 karakter' 
      });
      return;
    }
    setSavingProfile(true);
    setProfileMsg(null);
    setSaveSuccess(false);

    try {
      const res = await apiUpdateProfile({
        id: user.id,
        name: profileName,
        email: profileEmail,
        phone: profilePhone,
        picture: profilePicture,
        role: profileRole,
        currentPassword: currentPassword || undefined,
        newPassword: newPassword || undefined
      });
      if (res.user) {
        if (onUpdateUser) onUpdateUser(res.user);
        localStorage.setItem('kostUser', JSON.stringify(res.user));
        window.dispatchEvent(new CustomEvent('kostku_user_updated', { detail: res.user }));
        
        // Success feedback & haptic
        setSaveSuccess(true);
        if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
          window.navigator.vibrate([40, 30, 40]);
        }
        setProfileMsg({ 
          type: 'success', 
          title: 'Profil Berhasil Disimpan!',
          text: 'Perubahan profil & identitas akun Anda telah diperbarui dan langsung disinkronkan ke seluruh halaman KostKu.' 
        });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => setSaveSuccess(false), 3500);
        setTimeout(() => setProfileMsg(null), 5000);
      }
    } catch (err) {
      setProfileMsg({ 
        type: 'error', 
        title: 'Gagal Menyimpan Perubahan',
        text: err.message || 'Gagal memperbarui profil pengguna. Silakan periksa kembali dan coba lagi.' 
      });
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingBottom: '6rem' }}>
      
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '0.75rem',
        background: isLight ? '#ffffff' : '#0e1726',
        padding: 'clamp(0.9rem, 3vw, 1.25rem) clamp(0.95rem, 3vw, 1.5rem)',
        borderRadius: '18px',
        border: isLight ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(56, 189, 248, 0.16)',
        boxShadow: isLight ? '0 4px 16px rgba(15, 23, 42, 0.04)' : '0 10px 28px rgba(2, 6, 23, 0.45)'
      }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <h1 style={{ margin: 0, fontSize: 'clamp(1.2rem, 4vw, 1.5rem)', fontWeight: 800 }}>
              Pengaturan Akun
            </h1>
            <span style={{
              background: isLight ? 'rgba(37, 99, 235, 0.1)' : 'rgba(59, 130, 246, 0.15)',
              color: isLight ? '#2563eb' : '#93c5fd',
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: '8px',
              border: isLight ? '1px solid rgba(37, 99, 235, 0.25)' : '1px solid rgba(59, 130, 246, 0.3)'
            }}>
              {user?.role === 'owner' ? 'Mode Pemilik Kost' : user?.role === 'mitra' ? 'Mode Mitra UMKM' : user?.role === 'staff' ? 'Mode Staf Kost' : 'Mode Anak Kost'}
            </span>
          </div>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Kelola profil akun, kontak, ubah kata sandi, dan keamanan sesi akun Anda
          </p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        background: isLight ? '#f1f5f9' : '#0e1726',
        padding: '5px',
        borderRadius: '14px',
        border: isLight ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <button
          type="button"
          onClick={() => handleTabChange('profil')}
          style={{
            flex: '1 1 95px',
            padding: '8px 10px',
            borderRadius: '10px',
            background: activeTab === 'profil' ? 'var(--accent-gradient)' : 'transparent',
            color: activeTab === 'profil' ? 'white' : (isLight ? '#475569' : 'var(--text-secondary)'),
            fontWeight: 700,
            fontSize: 'clamp(0.74rem, 2.5vw, 0.88rem)',
            border: activeTab === 'profil' ? '1px solid rgba(255, 255, 255, 0.2)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            minWidth: 0,
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: activeTab === 'profil' ? '0 4px 14px rgba(37, 99, 235, 0.35)' : 'none'
          }}
        >
          <User size={15} style={{ flexShrink: 0 }} />
          <span>Profil Akun</span>
        </button>

        <button
          type="button"
          data-testid="tab-tema"
          onClick={() => handleTabChange('tema')}
          style={{
            flex: '1 1 115px',
            padding: '8px 10px',
            borderRadius: '10px',
            background: activeTab === 'tema' ? 'var(--accent-gradient)' : 'transparent',
            color: activeTab === 'tema' ? 'white' : (isLight ? '#475569' : 'var(--text-secondary)'),
            fontWeight: 700,
            fontSize: 'clamp(0.74rem, 2.5vw, 0.88rem)',
            border: activeTab === 'tema' ? '1px solid rgba(255, 255, 255, 0.2)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            minWidth: 0,
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: activeTab === 'tema' ? '0 4px 14px rgba(37, 99, 235, 0.35)' : 'none'
          }}
        >
          {isLight ? <Sun size={15} style={{ flexShrink: 0 }} /> : <Moon size={15} style={{ flexShrink: 0 }} />}
          <span>Tema &amp; Tampilan</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('keamanan')}
          style={{
            flex: '1 1 105px',
            padding: '8px 10px',
            borderRadius: '10px',
            background: activeTab === 'keamanan' ? 'var(--accent-gradient)' : 'transparent',
            color: activeTab === 'keamanan' ? 'white' : (isLight ? '#475569' : 'var(--text-secondary)'),
            fontWeight: 700,
            fontSize: 'clamp(0.74rem, 2.5vw, 0.88rem)',
            border: activeTab === 'keamanan' ? '1px solid rgba(255, 255, 255, 0.2)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            minWidth: 0,
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: activeTab === 'keamanan' ? '0 4px 14px rgba(37, 99, 235, 0.35)' : 'none'
          }}
        >
          <Shield size={15} style={{ flexShrink: 0 }} />
          <span>Keamanan Sesi</span>
        </button>
      </div>

      {/* FLOATING TOAST NOTIFICATION (Always visible regardless of scroll position) */}
      {profileMsg && (
        <div 
          role="alert"
          style={{
            position: 'fixed',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 18px',
            borderRadius: '16px',
            background: profileMsg.type === 'success' 
              ? (isLight ? '#065f46' : 'rgba(6, 78, 59, 0.95)')
              : (isLight ? '#991b1b' : 'rgba(127, 29, 29, 0.95)'),
            color: '#ffffff',
            boxShadow: profileMsg.type === 'success' 
              ? '0 10px 30px rgba(16, 185, 129, 0.4), 0 0 0 1px rgba(16, 185, 129, 0.4)' 
              : '0 10px 30px rgba(239, 68, 68, 0.4), 0 0 0 1px rgba(239, 68, 68, 0.4)',
            backdropFilter: 'blur(12px)',
            maxWidth: '92vw',
            width: 'max-content',
            animation: 'slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            cursor: 'pointer'
          }}
          onClick={() => setProfileMsg(null)}
        >
          <div style={{
            background: profileMsg.type === 'success' ? 'rgba(52, 211, 153, 0.25)' : 'rgba(248, 113, 113, 0.25)',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            {profileMsg.type === 'success' ? (
              <CheckCircle2 size={19} color="#34d399" />
            ) : (
              <AlertCircle size={19} color="#f87171" />
            )}
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.9rem', letterSpacing: '-0.01em' }}>
              {profileMsg.title || (profileMsg.type === 'success' ? 'Berhasil Disimpan' : 'Pemberitahuan')}
            </div>
            <div style={{ fontSize: '0.78rem', opacity: 0.92, marginTop: '2px', lineHeight: 1.35 }}>
              {profileMsg.text}
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setProfileMsg(null);
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(255, 255, 255, 0.8)',
              cursor: 'pointer',
              padding: '4px',
              marginLeft: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* TAB 1: PROFIL AKUN */}
      {activeTab === 'profil' && (
        <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
            <div style={{ background: 'var(--accent-gradient)', padding: '8px', borderRadius: '10px', color: 'white', display: 'flex' }}>
              <User size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Profil & Identitas Akun</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Informasi nama lengkap, kontak WhatsApp, dan peran akun Anda di KostKu
              </span>
            </div>
          </div>

          {/* Profile Avatar Header with Interactive Photo Upload */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            background: isLight ? 'var(--card-bg)' : 'rgba(255, 255, 255, 0.02)',
            padding: '20px',
            borderRadius: '16px',
            border: '1px solid var(--border-color)',
            flexWrap: 'wrap'
          }}>
            {/* Avatar with Camera Trigger Overlay */}
            <div style={{ position: 'relative', width: '76px', height: '76px', flexShrink: 0 }}>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/png, image/jpeg, image/webp, image/gif"
                onChange={handlePhotoFileChange}
                style={{ display: 'none' }}
              />
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                title="Klik untuk memilih foto profil baru"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '3px solid #3b82f6',
                  boxShadow: '0 4px 16px rgba(59, 130, 246, 0.35)',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--accent-gradient)'
                }}
              >
                {profilePicture ? (
                  <img 
                    src={profilePicture} 
                    alt={user?.name || 'User'} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{
                    fontSize: '1.8rem',
                    fontWeight: 800,
                    color: 'white'
                  }}>
                    {(user?.name || 'K').charAt(0).toUpperCase()}
                  </div>
                )}

                {/* Loading Spinner Overlay */}
                {uploadingPhoto && (
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.65)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <RefreshCw size={24} className="animate-spin" />
                  </div>
                )}
              </div>

              {/* Floating Camera Button Badge */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingPhoto}
                title="Ganti Foto Profil"
                style={{
                  position: 'absolute',
                  bottom: '-2px',
                  right: '-2px',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: '#2563eb',
                  border: '2px solid var(--bg-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                  transition: 'transform 0.2s',
                  padding: 0
                }}
              >
                <Camera size={14} />
              </button>
            </div>

            {/* User Info & Quick Photo Actions */}
            <div style={{ flex: 1, minWidth: '220px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {user?.name || 'Pengguna'}
                </h2>
                <span className={`badge ${user?.role === 'owner' ? 'badge-primary' : user?.role === 'mitra' ? 'badge-warning' : user?.role === 'staff' ? 'badge-warning' : 'badge-success'}`}>
                  {user?.role === 'owner' ? 'Pemilik Kost' : user?.role === 'mitra' ? 'Mitra UMKM' : user?.role === 'staff' ? `Staf (${user?.jobTitle || 'Penjaga'})` : 'Anak Kost'}
                </span>
              </div>
              
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'block', marginTop: '2px' }}>
                {user?.email || 'Email belum diatur'}
              </span>
              {user?.kostUid && (
                <span style={{ fontSize: '0.75rem', color: '#93c5fd', display: 'block', marginTop: '2px' }}>
                  ID Kost Aktif: <strong>{user.kostUid}</strong>
                </span>
              )}

              {/* Kode Referral Pengguna di Profil */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '6px',
                padding: '4px 10px',
                borderRadius: '8px',
                background: isLight ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.08)',
                border: isLight ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid rgba(245, 158, 11, 0.25)',
                fontSize: '0.78rem'
              }}>
                <span style={{ fontWeight: 800, color: isLight ? '#92400e' : '#fbbf24' }}>
                  Kode Referral: <code style={{ fontFamily: 'monospace', fontWeight: 900, background: isLight ? '#ffffff' : 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '4px' }}>{userRefCode}</code>
                </span>
                <button
                  type="button"
                  onClick={handleCopyReferral}
                  style={{
                    background: referralCopied ? '#22c55e' : (isLight ? '#f59e0b' : '#d97706'),
                    border: 'none',
                    color: '#ffffff',
                    borderRadius: '5px',
                    padding: '2px 8px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {referralCopied ? 'Tersalin!' : 'Salin'}
                </button>
              </div>

              {/* Action Buttons to Upload / Remove */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingPhoto}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.78rem', padding: '6px 12px', gap: '6px' }}
                >
                  <Camera size={13} color="#3b82f6" />
                  <span>{profilePicture ? 'Ganti Foto' : 'Pilih Foto Profil'}</span>
                </button>

                {profilePicture && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    disabled={uploadingPhoto}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.78rem', padding: '6px 10px', color: '#f87171', borderColor: 'rgba(239, 68, 68, 0.3)', gap: '6px' }}
                    title="Hapus foto profil dan gunakan avatar inisial"
                  >
                    <Trash2 size={13} />
                    <span>Hapus</span>
                  </button>
                )}

                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Otomatis tersimpan & tampil di semua halaman
                </span>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={profileName}
                  onChange={e => setProfileName(e.target.value)}
                  className="input-field"
                  placeholder="Nama lengkap Anda"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Nomor WhatsApp / HP
                </label>
                <input
                  type="tel"
                  value={profilePhone}
                  onChange={e => setProfilePhone(e.target.value)}
                  className="input-field"
                  placeholder="contoh: 08123456789"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Alamat Email (Login)
                </label>
                <input
                  type="email"
                  required
                  value={profileEmail}
                  onChange={e => setProfileEmail(e.target.value)}
                  className="input-field"
                  placeholder="nama@gmail.com"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Kode Referral Akun
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    type="text"
                    readOnly
                    value={userRefCode}
                    className="input-field"
                    style={{
                      fontFamily: 'monospace',
                      fontWeight: 800,
                      background: isLight ? '#f8fafc' : 'rgba(255,255,255,0.05)',
                      letterSpacing: '1px'
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleCopyReferral}
                    className="btn btn-secondary"
                    style={{ whiteSpace: 'nowrap', padding: '10px 14px', fontSize: '0.82rem' }}
                  >
                    {referralCopied ? 'Tersalin!' : 'Salin'}
                  </button>
                </div>
              </div>

            </div>

            {/* Pilihan Peran / Mode Akun */}
            <div style={{
              marginTop: '0.5rem',
              paddingTop: '1.25rem',
              borderTop: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Shield size={17} color="#3b82f6" />
                    <span>Pilihan Peran &amp; Mode Akun</span>
                  </h4>
                  <p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Pilih peran Anda di KostKu. Mode peran ini dapat diubah kapan saja sesuai kebutuhan.
                  </p>
                </div>
                {profileRole !== user?.role && (
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: '8px',
                    background: 'rgba(234, 179, 8, 0.15)',
                    color: '#eab308',
                    border: '1px solid rgba(234, 179, 8, 0.35)'
                  }}>
                    Jangan lupa klik Simpan Perubahan di bawah
                  </span>
                )}
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '10px',
                marginTop: '10px'
              }}>
                {[
                  {
                    id: 'user',
                    title: 'Anak Kost / Penyewa',
                    tag: 'Default',
                    icon: <Home size={19} color="#3b82f6" />,
                    badgeColor: '#3b82f6',
                    desc: 'Cari & sewa kamar kost, bayar sewa via QRIS/Transfer, token PLN & PDAM, pesan galon/laundry, serta mading komunitas.'
                  },
                  {
                    id: 'owner',
                    title: 'Pemilik Kost (Owner)',
                    tag: 'Pengelola',
                    icon: <Building size={19} color="#10b981" />,
                    badgeColor: '#10b981',
                    desc: 'Kelola unit kamar, atur tarif & fasilitas, daftarkan properti baru di My Kost, terima calon penghuni, dan rekap keuangan.'
                  },
                  {
                    id: 'mitra',
                    title: 'Mitra UMKM Sekitar',
                    tag: 'Pedagang',
                    icon: <Store size={19} color="#f59e0b" />,
                    badgeColor: '#f59e0b',
                    desc: 'Daftarkan toko warung makan, laundry kiloan, atau depot galon. Atur menu & produk, serta kelola pesanan masuk anak kost.'
                  },
                  {
                    id: 'staff',
                    title: 'Karyawan / Staf Kost',
                    tag: 'Operasional',
                    icon: <UserCheck size={19} color="#8b5cf6" />,
                    badgeColor: '#8b5cf6',
                    desc: 'Akses tugas harian, checklist kebersihan kamar, input meteran listrik/air, dan koordinasi komplain perbaikan fasilitas.'
                  }
                ].map(opt => {
                  const isSelected = profileRole === opt.id;
                  const isCurrent = user?.role === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => setProfileRole(opt.id)}
                      style={{
                        padding: '14px 16px',
                        borderRadius: '16px',
                        border: isSelected 
                          ? `2px solid ${opt.badgeColor}` 
                          : (isLight ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.1)'),
                        background: isSelected 
                          ? (isLight ? `${opt.badgeColor}12` : `${opt.badgeColor}20`)
                          : (isLight ? '#f8fafc' : 'rgba(255, 255, 255, 0.02)'),
                        cursor: 'pointer',
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '8px',
                        boxShadow: isSelected 
                          ? (isLight ? `0 4px 14px ${opt.badgeColor}25` : `0 4px 16px ${opt.badgeColor}30`)
                          : 'none'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '10px',
                            background: `${opt.badgeColor}20`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            {opt.icon}
                          </div>
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '0.92rem', color: isSelected ? (isLight ? '#0f172a' : '#ffffff') : 'var(--text-primary)' }}>
                              {opt.title}
                            </div>
                            <div style={{ display: 'flex', gap: '5px', marginTop: '2px' }}>
                              <span style={{
                                fontSize: '0.68rem',
                                fontWeight: 700,
                                padding: '1px 6px',
                                borderRadius: '6px',
                                background: `${opt.badgeColor}20`,
                                color: opt.badgeColor
                              }}>
                                {opt.tag}
                              </span>
                              {isCurrent && (
                                <span style={{
                                  fontSize: '0.68rem',
                                  fontWeight: 600,
                                  padding: '1px 6px',
                                  borderRadius: '6px',
                                  background: isLight ? '#e2e8f0' : 'rgba(255, 255, 255, 0.1)',
                                  color: 'var(--text-secondary)'
                                }}>
                                  Aktif Saat Ini
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          border: isSelected ? `6px solid ${opt.badgeColor}` : (isLight ? '2px solid #94a3b8' : '2px solid rgba(255, 255, 255, 0.3)'),
                          background: isSelected ? (isLight ? '#ffffff' : '#0f172a') : 'transparent',
                          flexShrink: 0,
                          transition: 'all 0.15s ease'
                        }} />
                      </div>

                      <p style={{
                        margin: 0,
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.45
                      }}>
                        {opt.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {profileRole === 'owner' && !user?.kostUid && (
                <div style={{
                  marginTop: '12px',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  background: isLight ? '#f0fdf4' : 'rgba(16, 185, 129, 0.12)',
                  border: isLight ? '1px solid #bbf7d0' : '1px solid rgba(16, 185, 129, 0.3)',
                  color: isLight ? '#15803d' : '#6ee7b7',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Sparkles size={16} style={{ flexShrink: 0 }} />
                  <span>
                    <strong>Tips Pemilik Kost:</strong> Setelah menyimpan profil ini sebagai Owner, buka tab <strong>My Kost</strong> untuk mendaftarkan properti kost pertama Anda dengan mengklik tombol <em>"Buat Kost Sekarang"</em>.
                  </span>
                </div>
              )}
            </div>

            {/* Password Section */}
            <div style={{ marginTop: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <h4 style={{ margin: '0 0 10px 0', fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Lock size={15} color="#60a5fa" />
                <span>Ubah Kata Sandi (Opsional)</span>
              </h4>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                {user?.authProvider !== 'google' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                      Kata Sandi Saat Ini
                    </label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={e => setCurrentPassword(e.target.value)}
                      className="input-field"
                      placeholder="Masukkan sandi saat ini"
                    />
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Kata Sandi Baru
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    className="input-field"
                    placeholder="Minimal 6 karakter"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Konfirmasi Kata Sandi Baru
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    className="input-field"
                    placeholder="Ulangi kata sandi baru"
                  />
                </div>
              </div>
            </div>

            {/* In-Form Feedback Banner Directly Above the Submit Button */}
            {profileMsg && (
              <div style={{
                background: profileMsg.type === 'success' 
                  ? 'rgba(16, 185, 129, 0.12)' 
                  : 'rgba(239, 68, 68, 0.12)',
                border: profileMsg.type === 'success' 
                  ? '1px solid rgba(16, 185, 129, 0.35)' 
                  : '1px solid rgba(239, 68, 68, 0.35)',
                color: profileMsg.type === 'success' ? '#10b981' : '#f87171',
                padding: '12px 16px',
                borderRadius: '12px',
                fontSize: '0.88rem',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginTop: '0.75rem',
                animation: 'fadeIn 0.25s ease'
              }}>
                {profileMsg.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                <div style={{ flex: 1 }}>
                  {profileMsg.title && <strong style={{ display: 'block', marginBottom: '2px' }}>{profileMsg.title}</strong>}
                  <span style={{ fontSize: '0.82rem', opacity: 0.95 }}>{profileMsg.text}</span>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '12px', marginTop: '0.75rem', flexWrap: 'wrap' }}>
              {saveSuccess && (
                <span style={{ 
                  color: '#10b981', 
                  fontSize: '0.85rem', 
                  fontWeight: 700, 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px' 
                }}>
                  <CheckCircle2 size={16} /> Perubahan profil berhasil disimpan!
                </span>
              )}

              <button
                type="submit"
                disabled={savingProfile}
                className="btn btn-primary"
                style={{ 
                  gap: '8px', 
                  padding: '10px 18px', 
                  borderRadius: '10px',
                  background: saveSuccess 
                    ? 'linear-gradient(135deg, #059669 0%, #10b981 100%)' 
                    : undefined,
                  borderColor: saveSuccess ? '#059669' : undefined,
                  boxShadow: saveSuccess ? '0 4px 18px rgba(16, 185, 129, 0.45)' : undefined,
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                {savingProfile ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    <span>Menyimpan Perubahan...</span>
                  </>
                ) : saveSuccess ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>Tersimpan!</span>
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    <span>Simpan Perubahan Profil</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 2: KEAMANAN & SESI */}
      {activeTab === 'keamanan' && (
        <div className="card glass-panel" style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          border: '1px solid rgba(239, 68, 68, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: 'rgba(239, 68, 68, 0.15)', padding: '8px', borderRadius: '10px', color: '#ef4444' }}>
              <Shield size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Keamanan & Sesi Akun</h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Keluar dari sesi aktif aplikasi di perangkat ini
              </span>
            </div>
          </div>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: isLight ? '#f8fafc' : 'rgba(255, 255, 255, 0.04)',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.1)',
            padding: '16px 20px',
            borderRadius: '14px',
            gap: '12px',
            boxShadow: isLight ? '0 1px 3px rgba(15, 23, 42, 0.04)' : 'none'
          }}>
            <div>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: isLight ? '#0f172a' : '#f8fafc', display: 'block' }}>
                Metode Masuk: {user?.authProvider === 'google' ? 'Google Account (OAuth)' : 'Email & Password'}
              </span>
              <span style={{ fontSize: '0.78rem', color: isLight ? '#64748b' : '#94a3b8' }}>
                ID Pengguna: {user?.id}
              </span>
            </div>

            {onLogout && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Apakah Anda yakin ingin keluar dari akun KostKu?')) {
                    onLogout();
                  }
                }}
                className="btn"
                style={{
                  background: isLight ? '#fee2e2' : 'rgba(239, 68, 68, 0.15)',
                  color: isLight ? '#b91c1c' : '#f87171',
                  border: isLight ? '1px solid #fca5a5' : '1px solid rgba(239, 68, 68, 0.3)',
                  gap: '8px',
                  padding: '9px 20px',
                  borderRadius: '10px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <LogOut size={16} />
                <span>Keluar dari Akun</span>
              </button>
            )}
          </div>

          {/* Keluar dari Kepemilikan / Tim Pengelola (Succession: Co-Owner -> Admin -> Owner) */}
          {['owner', 'mitra', 'master', 'admin', 'staff', 'karyawan'].includes(String(user?.role || '').toLowerCase()) && (
            <div style={{
              background: isLight ? '#fffbeb' : 'rgba(245, 158, 11, 0.1)',
              border: isLight ? '1.5px solid #fcd34d' : '1.5px solid rgba(245, 158, 11, 0.38)',
              padding: '16px 20px',
              borderRadius: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <div style={{ flex: '1 1 260px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '0.95rem', color: isLight ? '#92400e' : '#fcd34d' }}>
                    <LogOut size={17} />
                    <span>Keluar dari Kepemilikan / Tim Pengelola</span>
                  </div>
                  <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: isLight ? '#78350f' : '#fde68a', lineHeight: 1.45 }}>
                    {['owner', 'mitra', 'master'].includes(String(user?.role || '').toLowerCase())
                      ? 'Keluar tanpa menghapus akun KostKu Anda: kepemilikan otomatis digantikan oleh Owner lain, atau Admin naik menjadi Owner jika tidak ada Owner lain.'
                      : 'Lepaskan jabatan pengelola/karyawan Anda dari properti atau toko ini tanpa menghapus akun pribadi.'}
                  </p>
                </div>
                {!showLeaveOwnerBox && (
                  <button
                    type="button"
                    data-testid="open-leave-ownership-btn"
                    onClick={async () => {
                      setLeaveOwnerError('');
                      setLeaveOwnerSuccess('');
                      setSelectedSuccessorId('');
                      setShowLeaveOwnerBox(true);
                      if (['owner', 'mitra', 'master'].includes(String(user?.role || '').toLowerCase())) {
                        try {
                          setLoadingSuccessors(true);
                          const orgOwnerId = resolveEffectiveOwnerId(user) || user?.id;
                          const list = await apiGetOwnerStaff(null, orgOwnerId);
                          const candidates = (Array.isArray(list) ? list : []).filter(m =>
                            m &&
                            String(m.id) !== String(user?.id) &&
                            ['owner', 'mitra', 'master', 'admin'].includes(String(m.role || '').toLowerCase())
                          );
                          setSuccessorCandidates(candidates);
                        } catch {
                          setSuccessorCandidates([]);
                        } finally {
                          setLoadingSuccessors(false);
                        }
                      }
                    }}
                    style={{
                      padding: '9px 16px',
                      borderRadius: '10px',
                      border: 'none',
                      background: '#d97706',
                      color: '#ffffff',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <LogOut size={15} />
                    <span>Keluar / Transfer</span>
                  </button>
                )}
              </div>

              {leaveOwnerSuccess && (
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: isLight ? '#047857' : '#6ee7b7' }}>
                  {leaveOwnerSuccess}
                </div>
              )}

              {showLeaveOwnerBox && (
                <div style={{
                  background: isLight ? '#ffffff' : 'rgba(15, 23, 42, 0.78)',
                  border: `1px solid ${isLight ? '#fde68a' : 'rgba(245, 158, 11, 0.35)'}`,
                  borderRadius: '12px',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: isLight ? '#0f172a' : '#f8fafc', lineHeight: 1.45 }}>
                    {['owner', 'mitra', 'master'].includes(String(user?.role || '').toLowerCase())
                      ? 'Pilih penerus kepemilikan secara spesifik atau biarkan otomatis (Owner lain dulu, lalu Admin jika tidak ada Owner lain):'
                      : 'Konfirmasi keluar dari tim pengelola properti/toko saat ini?'}
                  </span>
                  {['owner', 'mitra', 'master'].includes(String(user?.role || '').toLowerCase()) && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: isLight ? '#92400e' : '#fde68a' }}>
                        Pilih Penerus Owner / Admin
                      </label>
                      <select
                        data-testid="ownership-successor-select"
                        value={selectedSuccessorId}
                        disabled={loadingSuccessors || leavingOwnership}
                        onChange={(e) => setSelectedSuccessorId(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '9px',
                          border: `1.5px solid ${isLight ? '#fcd34d' : 'rgba(245, 158, 11, 0.45)'}`,
                          background: isLight ? '#fffbeb' : '#0f172a',
                          color: isLight ? '#0f172a' : '#f8fafc',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          outline: 'none'
                        }}
                      >
                        <option value="">
                          {loadingSuccessors
                            ? 'Memuat daftar Owner & Admin...'
                            : 'Otomatis (Owner lain lebih dulu, lalu Admin tertua)'}
                        </option>
                        {successorCandidates.map(cand => {
                          const isCandOwner = ['owner', 'mitra', 'master'].includes(String(cand.role || '').toLowerCase());
                          return (
                            <option key={cand.id} value={String(cand.id)}>
                              {isCandOwner ? '👑 Owner' : '🛡️ Admin'} — {cand.name || cand.email} {isCandOwner ? '(Owner / Co-Owner)' : '(Akan naik jadi Owner)'}
                            </option>
                          );
                        })}
                      </select>
                      {!loadingSuccessors && successorCandidates.length === 0 && (
                        <span style={{ fontSize: '0.74rem', color: isLight ? '#92400e' : '#fcd34d' }}>
                          Belum ada Co-Owner atau Admin lain di tim. Tambahkan lewat menu Karyawan terlebih dahulu sebelum keluar.
                        </span>
                      )}
                    </div>
                  )}
                  {leaveOwnerError && (
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#dc2626' }}>
                      {leaveOwnerError}
                    </div>
                  )}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      disabled={leavingOwnership}
                      onClick={() => {
                        setShowLeaveOwnerBox(false);
                        setLeaveOwnerError('');
                      }}
                      className="btn btn-secondary"
                      style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                    >
                      Batal
                    </button>
                    {['owner', 'mitra', 'master'].includes(String(user?.role || '').toLowerCase()) && selectedSuccessorId && (
                      <button
                        type="button"
                        data-testid="transfer-ownership-stay-btn"
                        disabled={leavingOwnership}
                        onClick={async () => {
                          try {
                            setLeavingOwnership(true);
                            setLeaveOwnerError('');
                            const res = await apiTransferOwnership({
                              userId: user?.id,
                              successorId: selectedSuccessorId,
                              leaveTeam: false
                            });
                            setShowLeaveOwnerBox(false);
                            setLeaveOwnerSuccess(res?.message || 'Kepemilikan utama berhasil dialihkan.');
                            if (res?.user && typeof onUpdateUser === 'function') {
                              onUpdateUser(res.user, 'KostKu');
                            }
                            await loadOwnershipHistory();
                          } catch (err) {
                            setLeaveOwnerError(err?.message || 'Gagal mengalihkan kepemilikan utama.');
                          } finally {
                            setLeavingOwnership(false);
                          }
                        }}
                        style={{
                          padding: '8px 14px',
                          borderRadius: '10px',
                          border: `1.5px solid ${isLight ? '#2563eb' : '#60a5fa'}`,
                          background: isLight ? '#eff6ff' : 'rgba(37, 99, 235, 0.2)',
                          color: isLight ? '#1d4ed8' : '#93c5fd',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          cursor: leavingOwnership ? 'wait' : 'pointer'
                        }}
                      >
                        Serahkan Utama (Tetap Co-Owner)
                      </button>
                    )}
                    <button
                      type="button"
                      data-testid="confirm-leave-ownership-btn"
                      disabled={leavingOwnership}
                      onClick={async () => {
                        try {
                          setLeavingOwnership(true);
                          setLeaveOwnerError('');
                          const res = await apiLeaveOwnership({
                            userId: user?.id,
                            ...(selectedSuccessorId ? { preferredSuccessorId: selectedSuccessorId } : {})
                          });
                          setShowLeaveOwnerBox(false);
                          setLeaveOwnerSuccess(res?.message || 'Berhasil keluar dari kepemilikan/tim.');
                          if (res?.user && typeof onUpdateUser === 'function') {
                            onUpdateUser(res.user, 'KostKu');
                          }
                          await loadOwnershipHistory();
                        } catch (err) {
                          setLeaveOwnerError(err?.message || 'Gagal keluar dari kepemilikan.');
                        } finally {
                          setLeavingOwnership(false);
                        }
                      }}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '10px',
                        border: 'none',
                        background: leavingOwnership ? '#94a3b8' : '#d97706',
                        color: '#ffffff',
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        cursor: leavingOwnership ? 'wait' : 'pointer'
                      }}
                    >
                      {leavingOwnership ? 'Memproses...' : 'Ya, Keluar Sekarang'}
                    </button>
                  </div>
                </div>
              )}

              {/* Audit Log Visual: Riwayat Serah-Terima Kepemilikan */}
              <div
                data-testid="ownership-history-section"
                style={{
                  marginTop: '4px',
                  paddingTop: '12px',
                  borderTop: `1px dashed ${isLight ? '#fcd34d' : 'rgba(245, 158, 11, 0.3)'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', fontWeight: 800, color: isLight ? '#92400e' : '#fde68a' }}>
                    <History size={14} />
                    <span>Riwayat Serah-Terima Kepemilikan ({ownershipHistory.length})</span>
                  </div>
                  <button
                    type="button"
                    onClick={loadOwnershipHistory}
                    disabled={loadingOwnershipHistory}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 9px',
                      borderRadius: '7px',
                      border: `1px solid ${isLight ? '#fde68a' : 'rgba(245, 158, 11, 0.35)'}`,
                      background: isLight ? '#ffffff' : 'rgba(15, 23, 42, 0.6)',
                      color: isLight ? '#92400e' : '#fde68a',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    <RefreshCw size={11} />
                    <span>{loadingOwnershipHistory ? 'Memuat...' : 'Segarkan'}</span>
                  </button>
                </div>

                {ownershipHistory.length === 0 ? (
                  <div style={{ fontSize: '0.75rem', color: isLight ? '#78350f' : '#fcd34d', opacity: 0.85 }}>
                    Belum ada riwayat transfer atau suksesi kepemilikan di tim ini.
                  </div>
                ) : (
                  <div
                    data-testid="ownership-history-list"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      maxHeight: '190px',
                      overflowY: 'auto'
                    }}
                  >
                    {ownershipHistory.map(ev => {
                      const badgeLabel = ev.promotedFromAdmin
                        ? 'Admin → Owner'
                        : (ev.action === 'transfer_stay'
                            ? 'Transfer (Tetap Co-Owner)'
                            : (ev.action === 'coowner_leave'
                                ? 'Co-Owner Keluar'
                                : (ev.action === 'account_delete' ? 'Hapus Akun Owner' : 'Suksesi Keluar')));
                      const timeText = ev.timestamp
                        ? new Date(ev.timestamp).toLocaleString('id-ID', {
                            day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                          })
                        : '-';
                      return (
                        <div
                          key={ev.id}
                          style={{
                            padding: '8px 10px',
                            borderRadius: '9px',
                            background: isLight ? 'rgba(255,255,255,0.85)' : 'rgba(15, 23, 42, 0.65)',
                            border: `1px solid ${isLight ? '#fde68a' : 'rgba(245, 158, 11, 0.25)'}`,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '3px'
                          }}
                        >
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.77rem', fontWeight: 800, color: isLight ? '#0f172a' : '#f8fafc' }}>
                              <span>{ev.fromUserName || 'Owner'}</span>
                              <ArrowRight size={12} style={{ color: '#d97706' }} />
                              <span>{ev.toUserName || 'Penerus'}</span>
                            </div>
                            <span style={{
                              padding: '2px 7px',
                              borderRadius: '999px',
                              fontSize: '0.67rem',
                              fontWeight: 800,
                              background: ev.promotedFromAdmin
                                ? (isLight ? '#dcfce7' : 'rgba(16, 185, 129, 0.2)')
                                : (isLight ? '#dbeafe' : 'rgba(59, 130, 246, 0.22)'),
                              color: ev.promotedFromAdmin
                                ? (isLight ? '#047857' : '#6ee7b7')
                                : (isLight ? '#1d4ed8' : '#93c5fd')
                            }}>
                              {badgeLabel}
                            </span>
                          </div>
                          {ev.summary && (
                            <div style={{ fontSize: '0.73rem', color: isLight ? '#475569' : '#cbd5e1', lineHeight: 1.4 }}>
                              {ev.summary}
                            </div>
                          )}
                          <div style={{ fontSize: '0.68rem', color: isLight ? '#94a3b8' : '#94a3b8', fontWeight: 600 }}>
                            {timeText}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Danger Zone: Hapus Akun Permanen */}
          <div style={{
            background: isLight ? '#fff1f2' : 'rgba(127, 29, 29, 0.22)',
            border: isLight ? '1.5px solid #fda4af' : '1.5px solid rgba(248, 113, 113, 0.45)',
            padding: '16px 20px',
            borderRadius: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ flex: '1 1 260px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '0.95rem', color: isLight ? '#be123c' : '#fca5a5' }}>
                  <Trash2 size={17} />
                  <span>Hapus Akun Permanen dari Database KostKu</span>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: isLight ? '#881337' : '#fecdd3', lineHeight: 1.45 }}>
                  Menghapus akun Anda beserta data warung/properti yang dimiliki dari database KostKu. Tindakan ini tidak dapat dibatalkan.
                </p>
              </div>
              {!showDeleteAccountBox && (
                <button
                  type="button"
                  data-testid="open-delete-account-btn"
                  onClick={() => {
                    setDeleteAccountConfirm('');
                    setDeleteAccountError('');
                    setShowDeleteAccountBox(true);
                  }}
                  style={{
                    padding: '9px 16px',
                    borderRadius: '10px',
                    border: 'none',
                    background: '#dc2626',
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Trash2 size={15} />
                  <span>Hapus Akun</span>
                </button>
              )}
            </div>

            {showDeleteAccountBox && (
              <div style={{
                background: isLight ? '#ffffff' : 'rgba(15, 23, 42, 0.75)',
                border: `1px solid ${isLight ? '#fecdd3' : 'rgba(248, 113, 113, 0.35)'}`,
                borderRadius: '12px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}>
                <label
                  htmlFor="delete-account-confirm-input"
                  style={{ fontSize: '0.78rem', fontWeight: 700, color: isLight ? '#0f172a' : '#f8fafc' }}
                >
                  Ketik <strong>HAPUS</strong> atau email akun Anda ({user?.email || 'email akun'}) untuk konfirmasi penghapusan permanen:
                </label>
                <input
                  id="delete-account-confirm-input"
                  data-testid="delete-account-confirm-input"
                  type="text"
                  value={deleteAccountConfirm}
                  onChange={(e) => setDeleteAccountConfirm(e.target.value)}
                  placeholder="Ketik HAPUS"
                  className="input-field"
                />
                {deleteAccountError && (
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#dc2626' }}>
                    {deleteAccountError}
                  </div>
                )}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    disabled={deletingAccount}
                    onClick={() => {
                      setShowDeleteAccountBox(false);
                      setDeleteAccountConfirm('');
                      setDeleteAccountError('');
                    }}
                    className="btn btn-secondary"
                    style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    data-testid="confirm-delete-account-btn"
                    disabled={deletingAccount}
                    onClick={async () => {
                      const typed = deleteAccountConfirm.trim();
                      const emailMatch = user?.email && typed.toLowerCase() === String(user.email).trim().toLowerCase();
                      const phraseMatch = typed.toUpperCase() === 'HAPUS' || typed.toUpperCase() === 'HAPUS AKUN';
                      if (!emailMatch && !phraseMatch) {
                        setDeleteAccountError('Ketik "HAPUS" atau alamat email akun Anda dengan benar untuk konfirmasi.');
                        return;
                      }
                      try {
                        setDeletingAccount(true);
                        setDeleteAccountError('');
                        await apiDeleteAccount({
                          id: user?.id,
                          email: user?.email,
                          confirmText: phraseMatch ? 'HAPUS' : typed
                        });
                        try {
                          localStorage.removeItem('kostUser');
                          localStorage.removeItem('kostName');
                          localStorage.removeItem('kostku_register_draft_v1');
                          sessionStorage.removeItem('kostku_register_session_v1');
                        } catch (_) {}
                        if (typeof onLogout === 'function') {
                          onLogout();
                        } else {
                          window.location.replace('/login');
                        }
                      } catch (err) {
                        setDeleteAccountError(err?.message || 'Gagal menghapus akun dari database.');
                      } finally {
                        setDeletingAccount(false);
                      }
                    }}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '10px',
                      border: 'none',
                      background: deletingAccount ? '#94a3b8' : '#b91c1c',
                      color: '#ffffff',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: deletingAccount ? 'wait' : 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Trash2 size={14} />
                    <span>{deletingAccount ? 'Menghapus Akun...' : 'Ya, Hapus Akun Permanen'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: TEMA & TAMPILAN APLIKASI */}
      {activeTab === 'tema' && (
        <div className="card glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
            <div style={{ background: 'var(--accent-gradient)', padding: '8px', borderRadius: '10px', color: 'white', display: 'flex' }}>
              <Palette size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Pilihan Tema & Mode Tampilan</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Sesuaikan kenyamanan visual Anda antara Mode Terang (Light Mode) dan Mode Gelap (Dark Mode).
              </span>
            </div>
          </div>

          {/* Theme Option Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '12px' }}>
            {/* Dark Mode Card */}
            <div
              data-testid="choose-theme-dark"
              onClick={() => setTheme('dark')}
              style={{
                background: isDark ? 'rgba(37, 99, 235, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                border: isDark ? '2px solid #3b82f6' : '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '1.25rem',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'all 0.2s',
                boxShadow: isDark ? '0 8px 24px -4px rgba(37, 99, 235, 0.3)' : 'none'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: '#0e1726',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Moon size={20} color="#60a5fa" />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: isDark ? '#60a5fa' : 'var(--text-primary)' }}>
                      Mode Gelap (Dark Mode)
                    </h4>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      Default Twilight Blue
                    </span>
                  </div>
                </div>
                <input
                  type="radio"
                  name="theme_picker"
                  checked={isDark}
                  onChange={() => setTheme('dark')}
                  style={{ accentColor: '#2563eb', transform: 'scale(1.2)' }}
                />
              </div>

              {/* Visual Mini Preview Box */}
              <div style={{
                background: '#080d1a',
                borderRadius: '10px',
                padding: '10px',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}>
                <div style={{ height: '8px', width: '45%', background: '#2563eb', borderRadius: '4px' }} />
                <div style={{ height: '6px', width: '80%', background: 'rgba(255,255,255,0.2)', borderRadius: '3px' }} />
                <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                  <div style={{ height: '24px', flex: 1, background: '#0e1726', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }} />
                  <div style={{ height: '24px', flex: 1, background: '#0e1726', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }} />
                </div>
              </div>

              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Sangat nyaman untuk pemakaian malam hari, ramah bagi mata yang lelah, dan menghemat konsumsi baterai perangkat layar OLED/AMOLED.
              </p>
            </div>

            {/* Light Mode Card */}
            <div
              data-testid="choose-theme-light"
              onClick={() => setTheme('light')}
              style={{
                background: isLight ? 'rgba(37, 99, 235, 0.10)' : 'rgba(255, 255, 255, 0.02)',
                border: isLight ? '2px solid #2563eb' : '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '1.25rem',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'all 0.2s',
                boxShadow: isLight ? '0 8px 24px -4px rgba(37, 99, 235, 0.25)' : 'none'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: '#f8fafc',
                    border: '1px solid rgba(15,23,42,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Sun size={20} color="#d97706" />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: isLight ? '#2563eb' : 'var(--text-primary)' }}>
                      Mode Terang (Light Mode)
                    </h4>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      Clean Slate & Ivory
                    </span>
                  </div>
                </div>
                <input
                  type="radio"
                  name="theme_picker"
                  checked={isLight}
                  onChange={() => setTheme('light')}
                  style={{ accentColor: '#2563eb', transform: 'scale(1.2)' }}
                />
              </div>

              {/* Visual Mini Preview Box */}
              <div style={{
                background: '#f1f5f9',
                borderRadius: '10px',
                padding: '10px',
                border: '1px solid rgba(15,23,42,0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}>
                <div style={{ height: '8px', width: '45%', background: '#2563eb', borderRadius: '4px' }} />
                <div style={{ height: '6px', width: '80%', background: 'rgba(15,23,42,0.2)', borderRadius: '3px' }} />
                <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                  <div style={{ height: '24px', flex: 1, background: '#ffffff', borderRadius: '6px', border: '1px solid rgba(15,23,42,0.1)' }} />
                  <div style={{ height: '24px', flex: 1, background: '#ffffff', borderRadius: '6px', border: '1px solid rgba(15,23,42,0.1)' }} />
                </div>
              </div>

              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Tampilan bersih, kontras tinggi, dan tajam. Sangat optimal untuk ruangan berlampu terang atau di bawah sinar matahari siang hari.
              </p>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg-hover)',
            padding: '10px 14px',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)'
          }}>
            <span><strong>Tip Cepat:</strong> Anda juga bisa mengganti mode terang/gelap langsung dari tombol di Navbar atas atau Sidebar kapan saja.</span>
          </div>
        </div>
      )}

    </div>
  );
};

export default Pengaturan;
