import { decodeGoogleCredential } from '../utils/googleAuth';
import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  ArrowRight, 
  ArrowLeft,
  Lock, 
  User, 
  Sparkles, 
  AlertCircle, 
  X, 
  Check, 
  UserPlus, 
  Building, 
  Key, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck,
  CheckCircle2,
  Crown,
  Wrench,
  Search,
  Zap,
  Copy,
  ExternalLink,
  Truck,
  CreditCard
} from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  apiLogin, 
  apiGoogleAuth, 
  apiCheckEmail, 
  apiGetGoogleClientId, 
  apiSetGoogleClientId 
} from '../services/api';
import { DEFAULT_GOOGLE_CLIENT_ID } from '../config/version';
import { useTheme } from '../context/ThemeContext';
import AccountRecoveryModal from '../components/AccountRecoveryModal';
import { getStaffDefaultPath } from '../utils/staffRole';
import { isKasirSubdomain as checkKasirSubdomain, buildPortalAuthUrl, tryCrossOriginHandoff } from '../utils/authBridge';

export default function Login({ onLogin }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  // Google Sign-In State: Default new account role to 'owner'
  const [googleRole] = useState('owner');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [unregisteredGooglePrompt, setUnregisteredGooglePrompt] = useState(null);

  // Anti-Bot Honeypot Trap
  const [honeypot, setHoneypot] = useState('');

  // Google OAuth 2.0 / Client ID Configuration
  const [googleClientId, setGoogleClientId] = useState('');

  const mainGoogleBtnContainerRef = useRef(null);
  const loginIdInputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Load Google Client ID on mount
  useEffect(() => {
    const loadClientId = async () => {
      let cid = localStorage.getItem('kostku_google_client_id') || import.meta.env.VITE_GOOGLE_CLIENT_ID || DEFAULT_GOOGLE_CLIENT_ID || '';
      try {
        const res = await apiGetGoogleClientId();
        if (res?.clientId) {
          cid = res.clientId;
        }
      } catch (err) {
        // use local
      }
      if (cid) {
        setGoogleClientId(cid);
      }
    };
    loadClientId();
  }, [location.search]);

  // Handle callback when Google OAuth returns real JWT credential (from One Tap or renderButton)
  const handleGoogleCredentialResponse = async (response) => {
    if (!response?.credential) return;

    try {
      setGoogleLoading(true);
      setError('');
      setUnregisteredGooglePrompt(null);

      const decoded = decodeGoogleCredential(response.credential);
      if (decoded?.email) {
        const check = await apiCheckEmail(decoded.email);
        if (!check?.exists) {
          const sp = new URLSearchParams(location.search);
          const regParams = new URLSearchParams({
            role: sp.get('role') || 'mitra',
            fromGoogle: 'true'
          });
          if (sp.get('redirect')) regParams.set('redirect', sp.get('redirect'));
          if (sp.get('returnOrigin')) regParams.set('returnOrigin', sp.get('returnOrigin'));
          setUnregisteredGooglePrompt({
            email: decoded.email,
            regUrl: `/register?${regParams.toString()}`,
            state: {
              googleCredential: response.credential,
              googleProfile: decoded
            }
          });
          return;
        }
      }

      // Send real credential token to backend
      const data = await apiGoogleAuth({
        credential: response.credential,
        role: googleRole
      });

      handleSuccessfulGoogleLogin(data);
    } catch (err) {
      setError(err.message || 'Gagal masuk dengan akun Google resmi.');
    } finally {
      setGoogleLoading(false);
    }
  };

  // Trigger Native Google Popup (Direct accounts.google.com UI)
  const triggerGoogleOAuthPopup = (role = googleRole) => {
    setError('');
    const activeCid = googleClientId || DEFAULT_GOOGLE_CLIENT_ID;

    if (typeof window !== 'undefined' && window.google?.accounts?.oauth2 && activeCid) {
      let oauthSafetyTimer = null;
      try {
        setGoogleLoading(true);
        oauthSafetyTimer = setTimeout(() => {
          setGoogleLoading(false);
        }, 45000);
        const tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: activeCid,
          scope: 'email profile openid',
          error_callback: (err) => {
            if (oauthSafetyTimer) clearTimeout(oauthSafetyTimer);
            setGoogleLoading(false);
            if (err?.type === 'popup_failed_to_open') {
              setError('Popup Google diblokir browser. Izinkan popup atau gunakan form email & password.');
            }
          },
          callback: async (tokenResponse) => {
            if (oauthSafetyTimer) clearTimeout(oauthSafetyTimer);
            if (tokenResponse.error) {
              console.error('Google OAuth error:', tokenResponse);
              setGoogleLoading(false);
              if (tokenResponse.error !== 'popup_closed_by_user') {
                setError(`Google Sign-In: ${tokenResponse.error_description || tokenResponse.error}`);
              }
              return;
            }

            try {
              const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
              });
              if (!userRes.ok) throw new Error('Gagal memverifikasi profil Google');
              const profile = await userRes.json();

              if (profile?.email) {
                const check = await apiCheckEmail(profile.email);
                if (!check?.exists) {
                  const sp = new URLSearchParams(location.search);
                  const regParams = new URLSearchParams({
                    role: sp.get('role') || 'mitra',
                    fromGoogle: 'true'
                  });
                  if (sp.get('redirect')) regParams.set('redirect', sp.get('redirect'));
                  if (sp.get('returnOrigin')) regParams.set('returnOrigin', sp.get('returnOrigin'));
                  setUnregisteredGooglePrompt({
                    email: profile.email,
                    regUrl: `/register?${regParams.toString()}`,
                    state: {
                      googleProfile: profile,
                      googleToken: tokenResponse.access_token
                    }
                  });
                  return;
                }
              }

              const data = await apiGoogleAuth({
                email: profile.email,
                name: profile.name,
                picture: profile.picture,
                googleId: profile.sub,
                role: role
              });

              handleSuccessfulGoogleLogin(data);
            } catch (err) {
              setError(err.message || 'Gagal masuk dengan akun Google.');
            } finally {
              setGoogleLoading(false);
            }
          }
        });

        tokenClient.requestAccessToken({ prompt: 'select_account' });
        return;
      } catch (err) {
        console.warn('Gagal memicu Google OAuth2 Popup:', err);
        setGoogleLoading(false);
      }
    }

    // Fallback if Google SDK not yet ready or blocked
    setError('Layanan Google Sign-In sedang memuat atau diblokir. Silakan login menggunakan nama/email dan password.');
  };

  const isKasirSubdomain = checkKasirSubdomain();

  // Initialize official Google Identity Services (GSI) when Client ID is available
  useEffect(() => {
    const activeCid = googleClientId || DEFAULT_GOOGLE_CLIENT_ID;
    if (!activeCid || typeof window === 'undefined' || isKasirSubdomain) return;

    const setupGsi = () => {
      if (!window.google?.accounts?.id) return;

      try {
        window.google.accounts.id.initialize({
          client_id: activeCid,
          callback: handleGoogleCredentialResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        // Render official Google button on main login page
        if (mainGoogleBtnContainerRef.current) {
          mainGoogleBtnContainerRef.current.innerHTML = '';
          const containerW = mainGoogleBtnContainerRef.current.clientWidth || (typeof window !== 'undefined' ? window.innerWidth - 72 : 320);
          window.google.accounts.id.renderButton(mainGoogleBtnContainerRef.current, {
            theme: 'outline',
            size: 'large',
            text: 'continue_with',
            shape: 'pill',
            width: Math.min(320, Math.max(220, Math.floor(containerW))),
            logo_alignment: 'left'
          });
        }

        // Show Google One Tap prompt automatically
        try {
          window.google.accounts.id.prompt();
        } catch (e) {}
      } catch (err) {
        console.warn('Inisialisasi Google Identity gagal:', err);
      }
    };

    if (window.google?.accounts?.id) {
      setupGsi();
    } else {
      const interval = setInterval(() => {
        if (window.google?.accounts?.id) {
          clearInterval(interval);
          setupGsi();
        }
      }, 200);
      return () => clearInterval(interval);
    }
  }, [googleClientId]);

  // Helper to determine destination path based on redirect & action URL query params
  const getDestinationPath = (userData) => {
    const searchParams = new URLSearchParams(location.search);
    const redirect = searchParams.get('redirect');
    const action = searchParams.get('action');

    if (redirect === 'home' || redirect === '/') {
      return action ? `/?action=${action}` : '/';
    }
    if (redirect === 'search') {
      return action ? `/search?action=${action}` : '/search';
    }
    if (redirect && redirect.startsWith('/')) {
      return action ? `${redirect}${redirect.includes('?') ? '&' : '?'}action=${action}` : redirect;
    }
    if (userData?.role) {
      const r = String(userData.role).toLowerCase();
      if (['mitra', 'bisnis', 'merchant', 'staff', 'karyawan', 'pegawai'].includes(r)) {
        return getStaffDefaultPath(userData);
      }
    }
    return '/dashboard';
  };

  // Success handler for Google auth flow
  const handleSuccessfulGoogleLogin = (data) => {
    if (data.kostName) {
      localStorage.setItem('kostName', data.kostName);
    }

    // Default to 'mitra' only if role is missing
    if (data.user && !data.user.role) {
      data.user.role = 'mitra';
    }

    // Ensure kostUser is in localStorage synchronously BEFORE onLogin and navigate
    localStorage.setItem('kostUser', JSON.stringify(data.user));
    onLogin(data.user, data.kostName);
    const destPath = getDestinationPath(data.user);
    const returnOrigin = new URLSearchParams(location.search).get('returnOrigin');
    if (tryCrossOriginHandoff({ handoffToken: data.handoffToken, redirectPath: destPath, returnOrigin })) {
      return;
    }
    navigate(destPath, { replace: true });
  };

  // Handler for successful account recovery
  const handleRecoverySuccess = (userData, customKostName) => {
    if (customKostName) {
      localStorage.setItem('kostName', customKostName);
    }
    localStorage.setItem('kostUser', JSON.stringify(userData));
    setShowRecoveryModal(false);
    onLogin(userData, customKostName);
    navigate(getDestinationPath(userData), { replace: true });
  };

  const handleCopyText = (text, key) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  // Standard password login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setUnregisteredGooglePrompt(null);

    // Check Honeypot trap
    if (honeypot.trim()) {
      setLoading(false);
      setError('Aktivitas otomatis (bot) terdeteksi.');
      return;
    }

    try {
      const data = await apiLogin(loginId, password, { website: honeypot });
      if (data.kostName) {
        localStorage.setItem('kostName', data.kostName);
      }
      // Default to 'mitra' only if role is missing
      if (data.user && !data.user.role) {
        data.user.role = 'mitra';
      }
      localStorage.setItem('kostUser', JSON.stringify(data.user));
      onLogin(data.user, data.kostName);
      const destPath = getDestinationPath(data.user);
      const returnOrigin = new URLSearchParams(location.search).get('returnOrigin');
      if (tryCrossOriginHandoff({ handoffToken: data.handoffToken, redirectPath: destPath, returnOrigin })) {
        return;
      }
      navigate(destPath, { replace: true });
    } catch (err) {
      setError(err.message || 'Login gagal. Periksa kembali email/nama dan password Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      width: '100%',
      maxWidth: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at 50% 20%, rgba(37, 99, 235, 0.15) 0%, var(--bg-main) 70%)',
      padding: 'clamp(1rem, 2.5vw, 2rem) 1rem',
      boxSizing: 'border-box'
    }}>
      <div style={{
        maxWidth: '460px',
        width: '100%',
        margin: '0 auto'
      }}>
        {/* FORM LOGIN UTAMA (REAL PRODUKSI) */}
        <div className="auth-panel-static animate-fade-in" style={{
          width: '100%',
          padding: 'clamp(1.25rem, 3.5vw, 2rem) clamp(1rem, 3.5vw, 1.85rem)',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div>
            {/* Top Back & Cancel Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <button
                type="button"
                onClick={() => {
                  if (window.history.length > 1) {
                    navigate(-1);
                  } else {
                    navigate('/');
                  }
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: '10px',
                  background: isLight ? '#f1f5f9' : 'rgba(255, 255, 255, 0.05)',
                  border: isLight ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.1)',
                  color: isLight ? '#1e293b' : '#cbd5e1',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.color = isLight ? '#0f172a' : '#ffffff';
                  e.currentTarget.style.background = isLight ? '#e2e8f0' : 'rgba(255, 255, 255, 0.1)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.color = isLight ? '#1e293b' : '#cbd5e1';
                  e.currentTarget.style.background = isLight ? '#f1f5f9' : 'rgba(255, 255, 255, 0.05)';
                }}
                title="Kembali ke halaman sebelumnya"
              >
                <ArrowLeft size={15} />
                <span>Kembali</span>
              </button>

              <Link
                to="/"
                style={{
                  fontSize: '0.8rem',
                  color: isLight ? '#64748b' : '#94a3b8',
                  textDecoration: 'none',
                  fontWeight: 500,
                  transition: 'color 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.color = isLight ? '#0f172a' : '#f1f5f9'}
                onMouseOut={e => e.currentTarget.style.color = isLight ? '#64748b' : '#94a3b8'}
                title="Batalkan login dan kembali ke beranda"
              >
                Batal
              </Link>
            </div>

            {/* Brand Logo */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <img 
                src="/logo.png" 
                alt="Logo KostKu" 
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  objectFit: 'contain',
                  boxShadow: 'var(--shadow-glow)'
                }} 
              />
            </div>

            <h2 style={{
              textAlign: 'center',
              margin: '0 0 0.5rem 0',
              fontSize: '1.6rem',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              background: isLight 
                ? 'linear-gradient(135deg, #0f172a 0%, #334155 100%)' 
                : 'linear-gradient(135deg, #fff 0%, #cbd5e1 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Masuk ke KostKu
            </h2>

            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.75rem' }}>
              Platform Manajemen & Marketplace Kost Terverifikasi
            </p>

            {new URLSearchParams(location.search).get('action') === 'add-kost' && (
              <div style={{
                background: isLight ? 'rgba(37, 99, 235, 0.08)' : 'rgba(37, 99, 235, 0.18)',
                border: '1px solid rgba(59, 130, 246, 0.35)',
                color: isLight ? '#1d4ed8' : '#93c5fd',
                padding: '0.85rem 1rem',
                borderRadius: '12px',
                marginBottom: '1.25rem',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                lineHeight: 1.4
              }}>
                <Sparkles size={18} style={{ flexShrink: 0 }} />
                <span>
                  <strong>Akses Tambah Kost:</strong> Silakan masuk terlebih dahulu. Setelah berhasil masuk, Anda akan langsung diarahkan untuk mendaftarkan properti kost baru Anda!
                </span>
              </div>
            )}

            {new URLSearchParams(location.search).get('redirect') === '/kasir' && (
              <div data-testid="login-kasir-required-banner" style={{
                background: isLight ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.16)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: isLight ? '#047857' : '#6ee7b7',
                padding: '0.85rem 1rem',
                borderRadius: '12px',
                marginBottom: '1.25rem',
                fontSize: '0.84rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                lineHeight: 1.4
              }}>
                <ShieldCheck size={18} style={{ flexShrink: 0 }} />
                <span>
                  <strong>Login Diperlukan untuk Kasir POS:</strong> Masuk dengan akun Mitra / Pemilik (default) atau gunakan akun Karyawan/Admin Anda agar membuka toko yang tepat.
                </span>
              </div>
            )}

            {unregisteredGooglePrompt && (
              <div data-testid="login-google-unregistered-prompt" style={{
                background: isLight ? '#fffbeb' : 'rgba(245, 158, 11, 0.14)',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                color: isLight ? '#92400e' : '#fde68a',
                padding: '0.9rem 1rem',
                borderRadius: '12px',
                marginBottom: '1.15rem',
                fontSize: '0.82rem',
                lineHeight: 1.45
              }}>
                <div style={{ fontWeight: 800, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertCircle size={15} style={{ flexShrink: 0 }} />
                  <span>Akun Google ({unregisteredGooglePrompt.email}) belum terdaftar</span>
                </div>
                <p style={{ margin: '0 0 10px' }}>
                  Jika Anda sudah ditambahkan oleh Owner Kasir lewat <strong>No. WhatsApp / Nama Akun</strong> atau memakai Gmail lain, silakan login lewat form <strong>Email / Nama Akun + Password</strong> di bawah (password default: <code>kostku123</code>).
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => navigate(unregisteredGooglePrompt.regUrl, { state: unregisteredGooglePrompt.state })}
                    className="btn btn-primary btn-sm"
                    style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                  >
                    Daftar Akun Baru
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUnregisteredGooglePrompt(null);
                      setTimeout(() => {
                        loginIdInputRef.current?.focus();
                        loginIdInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }, 50);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                  >
                    Login Pakai Password / WA
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: 'var(--accent-danger)',
                padding: '0.8rem',
                borderRadius: '10px',
                marginBottom: '1.25rem',
                fontSize: '0.85rem',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'center'
              }}>
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            {/* ══════════════════════════════════════════════════
                TOMBOL LOGIN RESMI GOOGLE (NATIVE UI & ONE-TAP)
                ══════════════════════════════════════════════════ */}
            {/* ══════════════════════════════════════════════════
                TOMBOL LOGIN RESMI GOOGLE (100% REAL)
                ══════════════════════════════════════════════════ */}
            <div style={{ marginBottom: '1.5rem', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {isKasirSubdomain ? (
                <a
                  href={buildPortalAuthUrl('/login', { redirect: '/kasir' })}
                  data-testid="kasir-google-login-bridge"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    width: '100%',
                    maxWidth: '320px',
                    height: '44px',
                    borderRadius: '999px',
                    border: `1px solid ${isLight ? '#dadce0' : 'rgba(255,255,255,0.2)'}`,
                    background: isLight ? '#ffffff' : 'rgba(255,255,255,0.06)',
                    color: isLight ? '#1f2937' : '#f8fafc',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    boxShadow: isLight ? '0 1px 2px rgba(0,0,0,0.05)' : 'none'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
                    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
                    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
                    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
                  </svg>
                  <span>Lanjutkan dengan Google via KostKu</span>
                </a>
              ) : (
                <div 
                  ref={mainGoogleBtnContainerRef} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    width: '100%', 
                    minHeight: '44px'
                  }} 
                />
              )}
              <div style={{ textAlign: 'center', marginTop: '6px' }}>
                <span style={{ fontSize: '0.75rem', color: isLight ? '#2563eb' : '#60a5fa' }}>
                  ✦ {isKasirSubdomain ? 'Masuk dengan Google melalui portal utama KostKu' : 'Login resmi Google: 1-klik akun tanpa password'}
                </span>
              </div>
            </div>

            {/* Separator */}
            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-muted)', marginBottom: '1.25rem', fontSize: '0.8rem' }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
              <span style={{ margin: '0 10px', color: 'var(--text-muted)' }}>atau login dengan password</span>
              <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
            </div>

            {/* Standard Form */}
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Anti-Bot Honeypot Trap */}
              <div style={{ display: 'none', position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
                <input 
                  type="text" 
                  name="website" 
                  tabIndex={-1} 
                  autoComplete="off" 
                  value={honeypot} 
                  onChange={e => setHoneypot(e.target.value)} 
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Email atau Nama Akun
                </label>
                <input 
                  ref={loginIdInputRef}
                  type="text" 
                  required
                  value={loginId} 
                  onChange={e => setLoginId(e.target.value)}
                  placeholder="nama@email.com, no. WA, atau nama akun" 
                  className="input-field"
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Password
                </label>
                <input 
                  type="password" 
                  required
                  value={password} 
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Masukkan password Anda" 
                  className="input-field"
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
                  <button 
                    type="button"
                    onClick={() => setShowRecoveryModal(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: isLight ? '#1d4ed8' : '#60a5fa',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      padding: 0,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <Key size={13} /> Lupa Password? Pulihkan Akun
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '0.5rem' }}>
                <button 
                  type="button" 
                  onClick={() => {
                    if (window.history.length > 1) {
                      navigate(-1);
                    } else {
                      navigate('/');
                    }
                  }}
                  className="btn btn-secondary"
                  style={{ flex: 1, padding: '12px', fontSize: '0.92rem' }}
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  disabled={loading} 
                  className="btn btn-primary"
                  style={{ flex: 1.8, padding: '12px', fontSize: '0.95rem', gap: '6px' }}
                >
                  {loading ? 'Memeriksa Akun...' : 'Masuk Sekarang'} <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>

          <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Belum memiliki akun terverifikasi?{' '}
            <Link to={`/register${location.search || ''}`} style={{ color: isLight ? '#2563eb' : '#60a5fa', fontWeight: 700, textDecoration: 'none' }}>
              Daftar Akun Baru
            </Link>
          </div>

          {/* Legal Footer Links */}
          <div style={{
            marginTop: '1rem',
            textAlign: 'center',
            fontSize: '0.78rem',
            color: isLight ? '#475569' : '#64748b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <Link to="/syarat-ketentuan" style={{ color: isLight ? '#475569' : '#94a3b8', textDecoration: 'none', fontWeight: 600 }}>
              Syarat & Ketentuan
            </Link>
            <span>•</span>
            <Link to="/kebijakan-privasi" style={{ color: isLight ? '#475569' : '#94a3b8', textDecoration: 'none', fontWeight: 600 }}>
              Kebijakan Privasi
            </Link>
            <span>•</span>
            <Link to="/tentang-kami" style={{ color: isLight ? '#475569' : '#94a3b8', textDecoration: 'none', fontWeight: 600 }}>
              Tentang Kami
            </Link>
          </div>
        </div>
      </div>

      {/* Modal Pemulihan Akun */}
      <AccountRecoveryModal 
        isOpen={showRecoveryModal} 
        onClose={() => setShowRecoveryModal(false)} 
        onSuccessLogin={handleRecoverySuccess} 
      />
    </div>
  );
}
