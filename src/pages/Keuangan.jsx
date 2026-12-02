import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  PieChart as RePieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  DollarSign, 
  CheckCircle, 
  Clock, 
  FileText, 
  Plus, 
  Trash2, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  RefreshCw,
  Wallet,
  AlertCircle,
  X,
  Receipt,
  QrCode,
  CreditCard,
  Printer,
  PieChart as PieIcon,
  BarChart2,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Check,
  ExternalLink,
  ShieldCheck,
  Search,
  Zap,
  Gift,
  Info,
  RotateCcw
} from 'lucide-react';
import { 
  apiGetInvoices, 
  apiGetExpenses, 
  apiVerifyInvoice, 
  apiAddExpense, 
  apiDeleteExpense,
  apiGetFlipConfig,
  apiFlipInquiry,
  apiFlipDisburse,
  apiGetWallet,
  apiSettleMitraWallet
} from '../services/api';

import PaymentGatewayModal from '../components/PaymentGatewayModal';
import DigitalReceiptModal from '../components/DigitalReceiptModal';
import FintechDunningAndReconcile from '../components/FintechDunningAndReconcile';
import OwnerNavBanner from '../components/OwnerNavBanner';
import { useTheme } from '../context/ThemeContext';
import { canDisburseMoney, isAdminRole } from '../utils/staffRole';

const PIE_COLORS = ['#10b981', '#ef4444'];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"];

const Keuangan = ({ user }) => {
  const { isLight } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get('tab');
  
  const [invoices, setInvoices] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Upgrade Modals State
  const [payInvoice, setPayInvoice] = useState(null);
  const [receiptInvoiceId, setReceiptInvoiceId] = useState(null);

  // Unified Wallet State (Single-Node Settlement & Overdraft Limit)
  const [unifiedWallet, setUnifiedWallet] = useState(() => {
    try {
      const stored = localStorage.getItem('kostku_unified_wallet');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return {
      owner_commission_balance: 25000,
      mitra_escrow_balance: 0,
      overdraft_limit: -15000
    };
  });
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [showSetorModal, setShowSetorModal] = useState(false);
  const [payoutBank, setPayoutBank] = useState({ 
    bank_name: 'BCA', 
    account_number: '8830192831', 
    account_holder: user?.name || 'Ibu Hj. Nurhasanah' 
  });
  const [withdrawAmount, setWithdrawAmount] = useState(0);
  const TRIPAY_DISBURSEMENT_FEE = 5000; // Biaya resmi transfer disbursement gateway TriPay per transaksi
  const [flipConfig, setFlipConfig] = useState({
    mode: 'production_ready',
    status: 'active',
    isDemo: false,
    feePerTransfer: 5000
  });
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquiryResult, setInquiryResult] = useState(null);
  const [payoutStep, setPayoutStep] = useState('form'); // 'form' | 'processing' | 'receipt'
  const [payoutReceipt, setPayoutReceipt] = useState(null);
  const [payoutExecuting, setPayoutExecuting] = useState(false);

  useEffect(() => {
    apiGetFlipConfig().then(cfg => {
      if (cfg) setFlipConfig(cfg);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const handleWalletSync = () => {
      try {
        const stored = localStorage.getItem('kostku_unified_wallet');
        if (stored) setUnifiedWallet(JSON.parse(stored));
      } catch (e) {}
    };
    window.addEventListener('kostku_wallet_updated', handleWalletSync);
    return () => window.removeEventListener('kostku_wallet_updated', handleWalletSync);
  }, []);

  const handleInquiryBank = async () => {
    if (!payoutBank.account_number || payoutBank.account_number.length < 5) {
      alert('Masukkan nomor rekening bank tujuan.');
      return;
    }
    setInquiryLoading(true);
    try {
      const res = await apiFlipInquiry({
        bank_code: payoutBank.bank_name,
        account_number: payoutBank.account_number
      });
      if (res.account_holder) {
        setPayoutBank(prev => ({ ...prev, account_holder: res.account_holder }));
        setInquiryResult(res);
      }
    } catch (err) {
      console.warn('Inquiry failed:', err);
    } finally {
      setInquiryLoading(false);
    }
  };

  const canDisburse = canDisburseMoney(user);
  const isAdminAccount = isAdminRole(user?.role);

  const handleOpenPayoutModal = () => {
    if (!canDisburse) {
      alert('Akun Admin memiliki akses operasional setara Owner, tetapi tidak diizinkan mencairkan atau mengeluarkan dana.');
      return;
    }
    const total = (Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0);
    setWithdrawAmount(total);
    setPayoutStep('form');
    setShowPayoutModal(true);
  };

  const handleExecutePayout = async () => {
    if (!canDisburse) {
      alert('Akun Admin tidak diizinkan mencairkan atau mengeluarkan dana.');
      return;
    }
    const totalAvailable = (Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0);
    const amountToWithdraw = Number(withdrawAmount) || 0;

    if (amountToWithdraw < 10000) {
      alert('Minimal penarikan dana adalah Rp 10.000.');
      return;
    }
    if (amountToWithdraw > totalAvailable) {
      alert('Nominal penarikan melebihi total saldo dompet yang tersedia.');
      return;
    }

    setPayoutExecuting(true);
    setPayoutStep('processing');
    try {
      // Step: Request TriPay Disbursement API
      const res = await apiFlipDisburse({
        bank_code: payoutBank.bank_name,
        account_number: payoutBank.account_number,
        account_holder: payoutBank.account_holder,
        amount: amountToWithdraw,
        actorId: user?.id,
        actorRole: user?.role,
        remark: `Payout KostKu ${user?.kostUid || 'General'}`
      });

      const receiptData = {
        ...res,
        amount: Number(res?.amount || amountToWithdraw) || amountToWithdraw,
        fee: TRIPAY_DISBURSEMENT_FEE,
        net_amount: Math.max(0, (Number(res?.amount || amountToWithdraw) || amountToWithdraw) - TRIPAY_DISBURSEMENT_FEE),
        bank_code: res?.bank_code || payoutBank.bank_name,
        account_number: res?.account_number || payoutBank.account_number,
        account_holder: res?.account_holder || payoutBank.account_holder || 'Ibu Hj. Nurhasanah'
      };

      // Deduct amount: first from owner commission, then escrow
      let rem = amountToWithdraw;
      let newOwnerComm = Number(unifiedWallet.owner_commission_balance) || 0;
      let newMitraEscrow = Number(unifiedWallet.mitra_escrow_balance) || 0;

      if (newOwnerComm >= rem) {
        newOwnerComm -= rem;
        rem = 0;
      } else {
        rem -= newOwnerComm;
        newOwnerComm = 0;
        newMitraEscrow = Math.max(0, newMitraEscrow - rem);
      }

      const updated = {
        ...unifiedWallet,
        owner_commission_balance: newOwnerComm,
        mitra_escrow_balance: newMitraEscrow
      };
      setUnifiedWallet(updated);
      localStorage.setItem('kostku_unified_wallet', JSON.stringify(updated));

      setPayoutReceipt(receiptData);
      setPayoutStep('receipt');
    } catch (err) {
      alert(err.message || 'Gagal memproses payout via TriPay.');
      setPayoutStep('form');
    } finally {
      setPayoutExecuting(false);
    }
  };

  const handleExecuteSetorMitra = async () => {
    if (!canDisburse) {
      alert('Akun Admin tidak diizinkan mengeluarkan atau menyetor dana keluar.');
      return;
    }
    const escrowAmt = Number(unifiedWallet.mitra_escrow_balance) || 0;
    try {
      const res = await apiSettleMitraWallet(escrowAmt);
      if (res?.wallet) {
        setUnifiedWallet(res.wallet);
        localStorage.setItem('kostku_unified_wallet', JSON.stringify(res.wallet));
        window.dispatchEvent(new Event('kostku_wallet_updated'));
      } else {
        const updated = {
          ...unifiedWallet,
          mitra_escrow_balance: 0
        };
        setUnifiedWallet(updated);
        localStorage.setItem('kostku_unified_wallet', JSON.stringify(updated));
        window.dispatchEvent(new Event('kostku_wallet_updated'));
      }
    } catch (e) {
      console.warn('Backend settle notice, fallback local:', e);
      const updated = {
        ...unifiedWallet,
        mitra_escrow_balance: 0
      };
      setUnifiedWallet(updated);
      localStorage.setItem('kostku_unified_wallet', JSON.stringify(updated));
      window.dispatchEvent(new Event('kostku_wallet_updated'));
    }
    setShowSetorModal(false);
    alert(`Titipan dana UMKM sebesar Rp ${escrowAmt.toLocaleString('id-ID')} telah ditandai lunas disetor ke mitra secara fisik/offline.`);
  };

  // Tabs: 'laporan' | 'tagihan' | 'pengeluaran' | 'dunning' | 'escrow'
  const allowedTabs = ['laporan', 'tagihan', 'pengeluaran', 'dunning', 'escrow'];
  const defaultTab = user?.role === 'staff' 
    ? 'pengeluaran' 
    : (allowedTabs.includes(requestedTab) ? requestedTab : 'laporan');
  const [activeTab, setActiveTab] = useState(defaultTab);
  
  const [showExpenseModal, setShowExpenseModal] = useState(false);

  // Expense form
  const [newExp, setNewExp] = useState({ title: '', amount: '', category: 'Operasional' });
  const [submitting, setSubmitting] = useState(false);

  // Hybrid Loyalty & Escrow Promo State
  const [escrowWallet, setEscrowWallet] = useState({
    available_balance: 100000,
    held_promo_balance: 75,
    pendingClaimsCount: 1,
    claimedCount: 1,
    expiredCount: 1
  });
  const [escrowClaims, setEscrowClaims] = useState([]);
  const [escrowMutations, setEscrowMutations] = useState([]);
  const [escrowLoading, setEscrowLoading] = useState(false);
  const [settlementExecuting, setSettlementExecuting] = useState(false);
  const [settlementFeedback, setSettlementFeedback] = useState('');
  const [claimFilter, setClaimFilter] = useState('ALL');
  const [showEscrowTooltip, setShowEscrowTooltip] = useState(false);

  const fetchEscrowWallet = async () => {
    setEscrowLoading(true);
    try {
      const res = await fetch('/api/merchant/wallet');
      const data = await res.json();
      if (res.ok && data.wallet) {
        setEscrowWallet(data.wallet);
        setEscrowClaims(data.claims || []);
        setEscrowMutations(data.mutations || []);
      }
    } catch (err) {
      console.warn('Failed to fetch escrow wallet:', err);
    } finally {
      setEscrowLoading(false);
    }
  };

  const handleRunBatchSettlement = async () => {
    setSettlementExecuting(true);
    setSettlementFeedback('');
    try {
      const res = await fetch('/api/admin/run-batch-settlement', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        if (data.processedCount > 0) {
          setSettlementFeedback(`Sukses! ${data.processedCount} nota kadaluarsa berhasil diselesaikan (+Rp ${(data.totalRefunded || 0).toLocaleString('id-ID')} dikembalikan ke saldo aktif).`);
        } else {
          setSettlementFeedback('Info: Tidak ada nota pending yang telah melewati batas deadline klaim (D+1 23:59 WIB).');
        }
        fetchEscrowWallet();
        setTimeout(() => setSettlementFeedback(''), 6000);
      } else {
        setSettlementFeedback('Gagal menjalankan settlement: ' + (data.error || 'Server error'));
      }
    } catch (err) {
      setSettlementFeedback('Gagal: Terjadi kesalahan jaringan saat settlement.');
    } finally {
      setSettlementExecuting(false);
    }
  };

  useEffect(() => {
    fetchEscrowWallet();
  }, []);

  // Synchronize tab with query param if requestedTab changes
  useEffect(() => {
    if (requestedTab && allowedTabs.includes(requestedTab)) {
      setActiveTab(requestedTab);
    }
  }, [requestedTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const fetchData = async () => {
    if (!user?.kostUid) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [dataInv, dataExp] = await Promise.all([
        apiGetInvoices(user.kostUid).catch(() => []),
        apiGetExpenses(user.kostUid).catch(() => [])
      ]);
      
      const invoicesList = Array.isArray(dataInv) ? dataInv : [];
      setInvoices(invoicesList);
      setExpenses(Array.isArray(dataExp) ? dataExp : []);

      // Auto-sync Unified Wallet from Backend (Single-Node Settlement source of truth)
      try {
        const backendWallet = await apiGetWallet();
        if (backendWallet && typeof backendWallet.owner_commission_balance === 'number') {
          setUnifiedWallet(backendWallet);
          localStorage.setItem('kostku_unified_wallet', JSON.stringify(backendWallet));
        }
      } catch (wErr) {
        console.warn('Backend wallet sync notice:', wErr);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user?.kostUid]);

  const handleVerify = async (id, userName, kamar) => {
    if (!window.confirm(`Verifikasi bahwa tagihan Kamar ${kamar} (${userName}) telah lunas diterima?`)) return;
    try {
      await apiVerifyInvoice(id);
      fetchData();
    } catch (err) {
      alert(err.message || 'Gagal memverifikasi tagihan');
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (isAdminAccount) {
      alert('Akun Admin tidak diizinkan mencatat atau mengeluarkan dana pengeluaran.');
      return;
    }
    if (!newExp.title || !newExp.amount) return;
    setSubmitting(true);

    try {
      await apiAddExpense(user.kostUid, newExp.title, newExp.amount, newExp.category);
      setNewExp({ title: '', amount: '', category: 'Operasional' });
      setShowExpenseModal(false);
      fetchData();
    } catch (err) {
      alert(err.message || 'Gagal menyimpan pengeluaran');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteExpense = async (id, title) => {
    if (isAdminAccount) {
      alert('Akun Admin tidak diizinkan menghapus catatan pengeluaran dana.');
      return;
    }
    if (!window.confirm(`Hapus catatan pengeluaran "${title}"?`)) return;
    try {
      await apiDeleteExpense(id);
      fetchData();
    } catch (err) {
      alert(err.message || 'Gagal menghapus');
    }
  };

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR', 
      maximumFractionDigits: 0 
    }).format(number || 0);
  };

  // Calculations for all-time totals
  const totalPemasukan = invoices
    .filter(i => String(i.status).toLowerCase() === 'lunas')
    .reduce((sum, i) => sum + Number(i.total || i.amount || 0), 0);

  const totalPengeluaran = expenses
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const labaBersih = totalPemasukan - totalPengeluaran;

  const totalPending = invoices
    .filter(i => String(i.status).toLowerCase() !== 'lunas')
    .reduce((sum, i) => sum + Number(i.total || i.amount || 0), 0);

  // Available Periods
  const availablePeriods = useMemo(() => {
    const map = new Map();
    [...invoices, ...expenses].forEach(item => {
      if (item.date) {
        const d = new Date(item.date);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        const label = `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
        map.set(key, label);
      }
    });
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [invoices, expenses]);

  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const now = new Date();

  // Filtered period calculations
  const {
    periodInvoices,
    periodExpenses,
    periodIncome,
    periodPotentialIncome,
    periodExpenseTotal,
    periodNetProfit,
    periodPaidCount,
    periodUnpaidCount,
    periodLabel
  } = useMemo(() => {
    let pInvoices = invoices;
    let pExpenses = expenses;
    let label = 'Semua Periode';

    if (selectedPeriod !== 'all') {
      const [sYear, sMonth] = selectedPeriod.split('-').map(Number);
      label = `${MONTH_NAMES[sMonth - 1]} ${sYear}`;
      pInvoices = invoices.filter(inv => {
        if (!inv.date) return false;
        const d = new Date(inv.date);
        return d.getMonth() === (sMonth - 1) && d.getFullYear() === sYear;
      });
      pExpenses = expenses.filter(exp => {
        if (!exp.date) return false;
        const d = new Date(exp.date);
        return d.getMonth() === (sMonth - 1) && d.getFullYear() === sYear;
      });
    }

    let paidCount = 0;
    let unpaidCount = 0;
    let income = 0;
    let potential = 0;

    pInvoices.forEach(inv => {
      const val = Number(inv.total || inv.amount || 0);
      potential += val;
      if (String(inv.status).toLowerCase() === 'lunas') {
        paidCount++;
        income += val;
      } else {
        unpaidCount++;
      }
    });

    const expenseTotal = pExpenses.reduce((sum, exp) => sum + Number(exp.amount || 0), 0);
    const netProfit = income - expenseTotal;

    return {
      periodInvoices: pInvoices,
      periodExpenses: pExpenses,
      periodIncome: income,
      periodPotentialIncome: potential,
      periodExpenseTotal: expenseTotal,
      periodNetProfit: netProfit,
      periodPaidCount: paidCount,
      periodUnpaidCount: unpaidCount,
      periodLabel: label
    };
  }, [invoices, expenses, selectedPeriod]);

  // Overall counts
  const allPaidCount = invoices.filter(i => String(i.status).toLowerCase() === 'lunas').length;
  const allUnpaidCount = invoices.filter(i => String(i.status).toLowerCase() !== 'lunas').length;

  const paymentPieData = [
    { name: 'Sudah Lunas', value: periodPaidCount },
    { name: 'Belum Bayar', value: periodUnpaidCount }
  ];

  // 6-Month Cash Flow Bar Chart Data
  const monthlyCashflow = useMemo(() => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const m = d.getMonth();
      const y = d.getFullYear();
      const label = `${MONTH_NAMES[m]} ${y}`;
      
      let inc = 0;
      invoices.forEach(inv => {
        if (!inv.date) return;
        const invDate = new Date(inv.date);
        if (invDate.getMonth() === m && invDate.getFullYear() === y && String(inv.status).toLowerCase() === 'lunas') {
          inc += Number(inv.total || inv.amount || 0);
        }
      });
      
      let exp = 0;
      expenses.forEach(e => {
        if (!e.date) return;
        const expDate = new Date(e.date);
        if (expDate.getMonth() === m && expDate.getFullYear() === y) {
          exp += Number(e.amount || 0);
        }
      });
      
      months.push({
        name: label,
        Pemasukan: inc,
        Pengeluaran: exp,
        LabaBersih: inc - exp
      });
    }
    return months;
  }, [invoices, expenses]);

  // Expenses category distribution
  const expenseByCategory = useMemo(() => {
    const cats = {};
    expenses.forEach(exp => {
      const cat = exp.category || 'Operasional';
      cats[cat] = (cats[cat] || 0) + Number(exp.amount || 0);
    });
    return Object.entries(cats).map(([name, amount]) => ({
      name,
      amount,
      percentage: totalPengeluaran > 0 ? ((amount / totalPengeluaran) * 100).toFixed(1) : 0
    })).sort((a, b) => b.amount - a.amount);
  }, [expenses, totalPengeluaran]);

  const paymentCollectionRate = (allPaidCount + allUnpaidCount) > 0
    ? Math.round((allPaidCount / (allPaidCount + allUnpaidCount)) * 100)
    : 100;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Print Stylesheet */}
      <style>{`
        @media print {
          body {
            background: #ffffff !important;
            color: #000000 !important;
          }
          aside, nav, .sidebar, .btn, .no-print, header, .mobile-bottom-nav, .tab-controls {
            display: none !important;
          }
          .card, .glass-panel {
            background: #ffffff !important;
            color: #000000 !important;
            border: 1px solid #cbd5e1 !important;
            box-shadow: none !important;
            break-inside: avoid;
          }
          .print-header {
            display: block !important;
            margin-bottom: 1.5rem;
          }
        }
      `}</style>

      {/* Unified Owner Command Header (Desktop Actions Integrated Inline) */}
      {user?.role !== 'staff' ? (
        <OwnerNavBanner
          user={user}
          activeNav="keuangan"
          onRefresh={fetchData}
          loading={loading}
          extraActions={
            <>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn btn-secondary btn-sm no-print"
                style={{ gap: '6px', padding: '7px 11px', borderRadius: '10px', fontSize: '0.77rem' }}
                title="Cetak atau unduh laporan keuangan sebagai PDF"
              >
                <Printer size={13} /> Cetak Laporan
              </button>
              <button
                type="button"
                data-testid="keuangan-add-expense-btn"
                disabled={isAdminAccount}
                className="btn btn-primary btn-sm no-print"
                onClick={() => {
                  if (isAdminAccount) {
                    alert('Akun Admin tidak diizinkan mencatat atau mengeluarkan dana pengeluaran.');
                    return;
                  }
                  setShowExpenseModal(true);
                }}
                style={{
                  gap: '6px',
                  padding: '7px 12px',
                  borderRadius: '10px',
                  fontSize: '0.77rem',
                  ...(isAdminAccount ? { opacity: 0.5, cursor: 'not-allowed' } : {})
                }}
                title={isAdminAccount ? 'Akses Admin: tidak diizinkan mencatat pengeluaran dana' : 'Catat Pengeluaran Baru'}
              >
                <Plus size={14} /> {isAdminAccount ? 'Pengeluaran Dibatasi' : 'Catat Pengeluaran'}
              </button>
            </>
          }
        />
      ) : (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          background: isLight ? '#ffffff' : '#0e1726',
          padding: 'clamp(0.85rem, 2.5vw, 1.25rem) clamp(0.9rem, 3vw, 1.5rem)',
          borderRadius: '18px',
          border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 'clamp(1.15rem, 3.8vw, 1.45rem)', fontWeight: 800, color: isLight ? '#0f172a' : '#f8fafc' }}>
              Pengeluaran Lapangan
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.82rem', color: isLight ? '#64748b' : '#94a3b8' }}>
              Pencatatan pengeluaran operasional dan pemeliharaan kost
            </p>
          </div>

          <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button
              type="button"
              onClick={fetchData}
              className="btn btn-secondary btn-sm"
              title="Segarkan data"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
            <button
              type="button"
              disabled={isAdminAccount}
              className="btn btn-primary btn-sm"
              onClick={() => {
                if (isAdminAccount) {
                  alert('Akun Admin tidak diizinkan mencatat pengeluaran dana.');
                  return;
                }
                setShowExpenseModal(true);
              }}
              style={{
                gap: '6px',
                ...(isAdminAccount ? { opacity: 0.5, cursor: 'not-allowed' } : {})
              }}
              title={isAdminAccount ? 'Akses Admin: tidak diizinkan mencatat pengeluaran dana' : 'Catat Pengeluaran Baru'}
            >
              <Plus size={15} /> {isAdminAccount ? 'Pengeluaran Dibatasi' : 'Catat Pengeluaran'}
            </button>
          </div>
        </div>
      )}

      {/* Financial Stat KPI Cards */}
      {user?.role === 'staff' ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem'
        }}>
          {/* Pengeluaran Staff */}
          <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid #ef4444' }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(220, 38, 38, 0.1) 100%)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              padding: '14px',
              borderRadius: '16px',
              color: 'var(--accent-danger)',
              display: 'flex'
            }}>
              <TrendingDown size={26} />
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>TOTAL PENGELUARAN OPERASIONAL</span>
              <h2 style={{ margin: '2px 0 0 0', fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-danger)' }}>
                {formatRupiah(totalPengeluaran)}
              </h2>
            </div>
          </div>

          <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid #10b981' }}>
            <div style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              padding: '14px',
              borderRadius: '16px',
              color: '#34d399',
              display: 'flex'
            }}>
              <Wallet size={26} />
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>TOTAL TRANSAKSI PENGELUARAN</span>
              <h2 style={{ margin: '2px 0 0 0', fontSize: '1.25rem', fontWeight: 800, color: 'white' }}>
                {expenses.length} Catatan
              </h2>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid-responsive-stats">
          {/* Pemasukan */}
          <div className="card glass-panel owner-kpi-card" style={{
            background: isLight ? '#ffffff' : '#0e1726',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span style={{ fontSize: '0.7rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Total Pemasukan
              </span>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '9px',
                background: isLight ? '#ecfdf5' : 'rgba(16, 185, 129, 0.16)',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <TrendingUp size={15} />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px' }}>
              <h2 style={{ margin: 0, fontSize: '1.38rem', fontWeight: 800, color: isLight ? '#059669' : '#34d399', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>
                {formatRupiah(totalPemasukan)}
              </h2>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: isLight ? '#64748b' : '#94a3b8', whiteSpace: 'nowrap' }}>
                {allPaidCount} lunas
              </span>
            </div>
          </div>

          {/* Pengeluaran */}
          <div className="card glass-panel owner-kpi-card" style={{
            background: isLight ? '#ffffff' : '#0e1726',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span style={{ fontSize: '0.7rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Total Pengeluaran
              </span>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '9px',
                background: isLight ? '#fef2f2' : 'rgba(239, 68, 68, 0.16)',
                color: '#ef4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <TrendingDown size={15} />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px' }}>
              <h2 style={{ margin: 0, fontSize: '1.38rem', fontWeight: 800, color: isLight ? '#dc2626' : '#f87171', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>
                {formatRupiah(totalPengeluaran)}
              </h2>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: isLight ? '#64748b' : '#94a3b8', whiteSpace: 'nowrap' }}>
                {expenses.length} catatan
              </span>
            </div>
          </div>

          {/* Laba Bersih */}
          <div className="card glass-panel owner-kpi-card" style={{
            background: isLight ? '#ffffff' : '#0e1726',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span style={{ fontSize: '0.7rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Saldo / Laba Bersih
              </span>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '9px',
                background: isLight ? '#eff6ff' : 'rgba(59, 130, 246, 0.16)',
                color: isLight ? '#2563eb' : '#60a5fa',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Wallet size={15} />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px' }}>
              <h2 style={{ margin: 0, fontSize: '1.38rem', fontWeight: 800, color: labaBersih >= 0 ? (isLight ? '#2563eb' : '#60a5fa') : '#ef4444', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>
                {formatRupiah(labaBersih)}
              </h2>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: isLight ? '#64748b' : '#94a3b8', whiteSpace: 'nowrap' }}>
                Kas bersih
              </span>
            </div>
          </div>

          {/* Tagihan Tertunda */}
          <div className="card glass-panel owner-kpi-card" style={{
            background: isLight ? '#ffffff' : '#0e1726',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span style={{ fontSize: '0.7rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Tagihan Tertunda
              </span>
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '9px',
                background: isLight ? '#fffbeb' : 'rgba(245, 158, 11, 0.16)',
                color: '#d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <AlertCircle size={15} />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px' }}>
              <h2 style={{ margin: 0, fontSize: '1.38rem', fontWeight: 800, color: totalPending > 0 ? '#f59e0b' : (isLight ? '#0f172a' : '#f8fafc'), fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.025em', whiteSpace: 'nowrap' }}>
                {formatRupiah(totalPending)}
              </h2>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: isLight ? '#64748b' : '#94a3b8', whiteSpace: 'nowrap' }}>
                {allUnpaidCount} pending
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Unified Wallet & Single-Node Settlement (Hyperlocal UMKM) */}
      {user?.role !== 'staff' && (
        <div
          className="card glass-panel"
          style={{
            background: isLight ? '#ffffff' : '#0e1726',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)',
            borderRadius: '18px',
            padding: '1.15rem 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                background: isLight ? '#eff6ff' : 'rgba(56, 189, 248, 0.15)',
                border: isLight ? '1px solid #bfdbfe' : '1px solid rgba(56, 189, 248, 0.3)',
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isLight ? '#2563eb' : '#38bdf8',
                flexShrink: 0
              }}>
                <Wallet size={19} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: isLight ? '#0f172a' : '#f8fafc' }}>
                    Unified Wallet &amp; Payout 1 Pintu
                  </h3>
                  <span style={{
                    fontSize: '0.68rem',
                    background: isLight ? '#ecfdf5' : 'rgba(16, 185, 129, 0.18)',
                    color: isLight ? '#059669' : '#34d399',
                    padding: '2px 8px',
                    borderRadius: '999px',
                    fontWeight: 700,
                    border: `1px solid ${isLight ? '#a7f3d0' : 'rgba(16, 185, 129, 0.3)'}`
                  }}>
                    Single-Node Settlement
                  </span>
                </div>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: isLight ? '#64748b' : '#94a3b8' }}>
                  Pusat komisi Owner &amp; titipan escrow UMKM (Biaya platform tetap Rp 500/transaksi)
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleOpenPayoutModal}
                className="btn btn-primary btn-sm"
                style={{ gap: '6px', padding: '7px 12px', borderRadius: '10px', fontSize: '0.78rem' }}
              >
                <ArrowUpRight size={14} /> Tarik Dana (Payout)
              </button>
              <button
                type="button"
                onClick={() => setShowSetorModal(true)}
                className="btn btn-secondary btn-sm"
                style={{ gap: '6px', padding: '7px 12px', borderRadius: '10px', fontSize: '0.78rem' }}
              >
                <CheckCircle2 size={14} color={isLight ? '#16a34a' : '#34d399'} /> Tandai Setor Mitra
              </button>
            </div>
          </div>

          {/* Overdraft Warning Banner */}
          {Number(unifiedWallet.owner_commission_balance) < 0 && (
            <div style={{
              background: isLight ? '#fef2f2' : 'rgba(239, 68, 68, 0.12)',
              border: isLight ? '1px solid #fecaca' : '1px solid rgba(239, 68, 68, 0.32)',
              borderRadius: '11px',
              padding: '9px 13px',
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              color: isLight ? '#dc2626' : '#f87171'
            }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                Saldo komisi owner saat ini minus (Rp {(Number(unifiedWallet.owner_commission_balance) || 0).toLocaleString('id-ID')}), beroperasi dalam kuota talangan COD maksimal -Rp 15.000.
              </span>
            </div>
          )}

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '0.85rem',
            background: isLight ? '#f8fafc' : 'rgba(255, 255, 255, 0.03)',
            padding: '1rem 1.1rem',
            borderRadius: '13px',
            border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(148, 163, 184, 0.14)'}`
          }}>
            <div>
              <span style={{ fontSize: '0.7rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Saldo Komisi Owner (Bersih)
              </span>
              <h4 style={{ margin: '4px 0 0 0', fontSize: '1.3rem', fontWeight: 800, color: Number(unifiedWallet.owner_commission_balance) < 0 ? (isLight ? '#dc2626' : '#f87171') : (isLight ? '#1d4ed8' : '#38bdf8'), fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' }}>
                Rp {(Number(unifiedWallet.owner_commission_balance) || 0).toLocaleString('id-ID')}
              </h4>
              <span style={{ fontSize: '0.72rem', color: isLight ? '#64748b' : '#94a3b8' }}>Hak owner termasuk kuota talangan COD</span>
            </div>

            <div>
              <span style={{ fontSize: '0.7rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Titipan Escrow Mitra UMKM
              </span>
              <h4 style={{ margin: '4px 0 0 0', fontSize: '1.3rem', fontWeight: 800, color: isLight ? '#b45309' : '#fbbf24', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' }}>
                Rp {(Number(unifiedWallet.mitra_escrow_balance) || 0).toLocaleString('id-ID')}
              </h4>
              <span style={{ fontSize: '0.72rem', color: isLight ? '#64748b' : '#94a3b8' }}>Dana titipan pesanan QRIS siap setor ke mitra</span>
            </div>

            <div>
              <span style={{ fontSize: '0.7rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Batas Overdraft COD
              </span>
              <h4 style={{ margin: '4px 0 0 0', fontSize: '1.3rem', fontWeight: 800, color: isLight ? '#059669' : '#34d399', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' }}>
                -Rp 15.000
              </h4>
              <span style={{ fontSize: '0.72rem', color: isLight ? '#64748b' : '#94a3b8' }}>Toleransi 30 transaksi COD talangan</span>
            </div>
          </div>
        </div>
      )}

      {/* Tabs Navigation */}
      <div className="tab-controls no-print" style={{
        display: 'inline-flex',
        background: isLight ? '#f1f5f9' : '#0e1726',
        border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(148, 163, 184, 0.16)'}`,
        padding: '4px',
        borderRadius: '12px',
        width: 'fit-content',
        maxWidth: '100%',
        gap: '3px',
        flexWrap: 'wrap'
      }}>
        {user?.role !== 'staff' && (
          <button
            type="button"
            onClick={() => handleTabChange('laporan')}
            style={{
              padding: '7px 13px',
              border: 'none',
              borderRadius: '9px',
              cursor: 'pointer',
              background: activeTab === 'laporan' ? '#2563eb' : 'transparent',
              color: activeTab === 'laporan' ? '#ffffff' : (isLight ? '#475569' : '#94a3b8'),
              fontWeight: activeTab === 'laporan' ? 700 : 600,
              fontSize: '0.8rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s'
            }}
          >
            <BarChart2 size={14} /> Analisis &amp; Laporan
          </button>
        )}

        {user?.role !== 'staff' && (
          <button
            type="button"
            onClick={() => handleTabChange('tagihan')}
            style={{
              padding: '7px 13px',
              border: 'none',
              borderRadius: '9px',
              cursor: 'pointer',
              background: activeTab === 'tagihan' ? '#2563eb' : 'transparent',
              color: activeTab === 'tagihan' ? '#ffffff' : (isLight ? '#475569' : '#94a3b8'),
              fontWeight: activeTab === 'tagihan' ? 700 : 600,
              fontSize: '0.8rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s'
            }}
          >
            <Receipt size={14} /> Tagihan ({invoices.length})
          </button>
        )}

        <button
          type="button"
          onClick={() => handleTabChange('pengeluaran')}
          style={{
            padding: '7px 13px',
            border: 'none',
            borderRadius: '9px',
            cursor: 'pointer',
            background: activeTab === 'pengeluaran' ? '#2563eb' : 'transparent',
            color: activeTab === 'pengeluaran' ? '#ffffff' : (isLight ? '#475569' : '#94a3b8'),
            fontWeight: activeTab === 'pengeluaran' ? 700 : 600,
            fontSize: '0.8rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            whiteSpace: 'nowrap',
            transition: 'all 0.15s'
          }}
        >
          <Wallet size={14} /> Pengeluaran ({expenses.length})
        </button>

        {user?.role !== 'staff' && (
          <button
            type="button"
            onClick={() => handleTabChange('dunning')}
            style={{
              padding: '7px 13px',
              border: 'none',
              borderRadius: '9px',
              cursor: 'pointer',
              background: activeTab === 'dunning' ? '#2563eb' : 'transparent',
              color: activeTab === 'dunning' ? '#ffffff' : (isLight ? '#475569' : '#94a3b8'),
              fontWeight: activeTab === 'dunning' ? 700 : 600,
              fontSize: '0.8rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s'
            }}
          >
            <Zap size={14} color={activeTab === 'dunning' ? '#ffffff' : '#f59e0b'} /> Otomasi Penagihan
          </button>
        )}

        <button
          type="button"
          onClick={() => handleTabChange('escrow')}
          style={{
            padding: '7px 13px',
            border: 'none',
            borderRadius: '9px',
            cursor: 'pointer',
            background: activeTab === 'escrow' ? '#2563eb' : 'transparent',
            color: activeTab === 'escrow' ? '#ffffff' : (isLight ? '#475569' : '#94a3b8'),
            fontWeight: activeTab === 'escrow' ? 700 : 600,
            fontSize: '0.8rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            whiteSpace: 'nowrap',
            transition: 'all 0.15s'
          }}
        >
          <Gift size={14} color={activeTab === 'escrow' ? '#ffffff' : '#10b981'} /> Dompet &amp; Escrow Promo
        </button>
      </div>

      {/* Tab Content 1: Analisis & Laporan */}
      {activeTab === 'laporan' && user?.role !== 'staff' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          
          {/* Period Selector Bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            background: isLight ? '#ffffff' : '#0e1726',
            padding: '10px 14px',
            borderRadius: '13px',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={16} color={isLight ? '#2563eb' : '#60a5fa'} />
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: isLight ? '#0f172a' : '#f8fafc' }}>Periode Laporan:</span>
              <span className="badge badge-primary" style={{ fontSize: '0.73rem' }}>{periodLabel}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <select
                className="input-field"
                style={{
                  width: 'auto',
                  padding: '6px 12px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  background: isLight ? '#f8fafc' : '#131f37',
                  color: isLight ? '#0f172a' : '#f8fafc',
                  border: `1px solid ${isLight ? '#cbd5e1' : 'rgba(148, 163, 184, 0.2)'}`,
                  borderRadius: '9px'
                }}
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
              >
                <option value="all">Semua Periode (Ringkasan Total)</option>
                {availablePeriods.map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Monthly Executive Mini Highlights */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.9rem'
          }}>
            <div className="card glass-panel" style={{
              padding: '1rem 1.15rem',
              borderRadius: '16px',
              background: isLight ? '#ffffff' : '#0e1726',
              border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Laba Bersih ({periodLabel})</span>
                <span className="badge badge-primary" style={{ fontSize: '0.68rem' }}>{periodLabel}</span>
              </div>
              <h3 style={{ margin: '8px 0 2px 0', fontSize: '1.3rem', fontWeight: 800, color: periodNetProfit >= 0 ? (isLight ? '#059669' : '#34d399') : '#ef4444', fontVariantNumeric: 'tabular-nums' }}>
                {formatRupiah(periodNetProfit)}
              </h3>
              <span style={{ fontSize: '0.74rem', color: isLight ? '#64748b' : '#94a3b8' }}>
                Pemasukan {formatRupiah(periodIncome)} &minus; Pengeluaran {formatRupiah(periodExpenseTotal)}
              </span>
            </div>

            <div className="card glass-panel" style={{
              padding: '1rem 1.15rem',
              borderRadius: '16px',
              background: isLight ? '#ffffff' : '#0e1726',
              border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Rasio Pelunasan Kost</span>
                <CheckCircle2 size={15} color={isLight ? '#059669' : '#34d399'} />
              </div>
              <h3 style={{ margin: '8px 0 2px 0', fontSize: '1.3rem', fontWeight: 800, color: isLight ? '#0284c7' : '#38bdf8', fontVariantNumeric: 'tabular-nums' }}>
                {(periodPaidCount + periodUnpaidCount) > 0 ? Math.round((periodPaidCount / (periodPaidCount + periodUnpaidCount)) * 100) : 100}% Lunas
              </h3>
              <span style={{ fontSize: '0.74rem', color: isLight ? '#64748b' : '#94a3b8' }}>
                {periodPaidCount} lunas dari {periodPaidCount + periodUnpaidCount} total tagihan
              </span>
            </div>

            <div className="card glass-panel" style={{
              padding: '1rem 1.15rem',
              borderRadius: '16px',
              background: isLight ? '#ffffff' : '#0e1726',
              border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: isLight ? '#64748b' : '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Potensi Pemasukan</span>
                <ArrowUpRight size={15} color={isLight ? '#2563eb' : '#60a5fa'} />
              </div>
              <h3 style={{ margin: '8px 0 2px 0', fontSize: '1.3rem', fontWeight: 800, color: isLight ? '#2563eb' : '#60a5fa', fontVariantNumeric: 'tabular-nums' }}>
                {formatRupiah(periodPotentialIncome)}
              </h3>
              <span style={{ fontSize: '0.74rem', color: isLight ? '#64748b' : '#94a3b8' }}>
                Terealisasi: {formatRupiah(periodIncome)}
              </span>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid-responsive-equal">
            
            {/* Chart 1: Bar Chart (6 Months Cashflow) */}
            <div className="card glass-panel" style={{
              minHeight: '350px',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '16px',
              background: isLight ? '#ffffff' : '#0e1726',
              border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BarChart2 size={17} color={isLight ? '#2563eb' : '#60a5fa'} />
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: isLight ? '#0f172a' : '#f8fafc' }}>Tren Arus Kas (Pemasukan vs Pengeluaran)</h3>
                </div>
                <span style={{ fontSize: '0.74rem', color: isLight ? '#64748b' : '#94a3b8' }}>6 Bulan Terakhir</span>
              </div>
              
              <div style={{ flex: 1, minHeight: '250px', minWidth: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyCashflow} margin={{ top: 10, right: 12, left: 10, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(148, 163, 184, 0.14)'} />
                    <XAxis dataKey="name" stroke={isLight ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} />
                    <YAxis width={64} stroke={isLight ? '#64748b' : '#94a3b8'} tick={{ fontSize: 10 }} tickFormatter={(val) => `Rp${(val/1000).toLocaleString('id-ID')}k`} />
                    <Tooltip
                      formatter={(val) => formatRupiah(val)}
                      contentStyle={{
                        background: isLight ? '#ffffff' : '#0e1726',
                        color: isLight ? '#0f172a' : '#f8fafc',
                        border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(148, 163, 184, 0.24)'}`,
                        borderRadius: '10px'
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
                    <Bar dataKey="Pemasukan" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="Pengeluaran" fill="#ef4444" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="LabaBersih" fill="#10b981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Payment Status Pie Chart */}
            <div className="card glass-panel" style={{
              minHeight: '320px',
              display: 'flex',
              flexDirection: 'column',
              minWidth: 0,
              borderRadius: '16px',
              background: isLight ? '#ffffff' : '#0e1726',
              border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <PieIcon size={17} color={isLight ? '#059669' : '#34d399'} />
                  <h3 style={{ margin: 0, fontSize: 'clamp(0.95rem, 3vw, 1.05rem)', fontWeight: 800, color: isLight ? '#0f172a' : '#f8fafc' }}>Rasio Pembayaran Tagihan</h3>
                </div>
                <span style={{ fontSize: '0.74rem', color: isLight ? '#64748b' : '#94a3b8' }}>Status Tagihan Aktif</span>
              </div>
              
              <div style={{ flex: 1, minHeight: '240px', minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {(allPaidCount === 0 && allUnpaidCount === 0) ? (
                  <div style={{ color: isLight ? '#64748b' : '#94a3b8', textAlign: 'center', fontSize: '0.86rem' }}>
                    Belum ada data tagihan terdaftar.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <RePieChart>
                      <Pie
                        data={paymentPieData}
                        cx="50%"
                        cy="46%"
                        innerRadius={46}
                        outerRadius={72}
                        paddingAngle={4}
                        dataKey="value"
                        labelLine={false}
                        label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                      >
                        {paymentPieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: isLight ? '#ffffff' : '#0e1726',
                          color: isLight ? '#0f172a' : '#f8fafc',
                          border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(148, 163, 184, 0.24)'}`,
                          borderRadius: '10px'
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
                    </RePieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

          </div>

          {/* Expense Category Breakdown & Audit Summary */}
          <div className="grid-responsive-equal">
            
            {/* Category Breakdown */}
            <div className="card glass-panel" style={{
              padding: '1.25rem',
              borderRadius: '16px',
              background: isLight ? '#ffffff' : '#0e1726',
              border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                <Layers size={17} color="#f59e0b" />
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: isLight ? '#0f172a' : '#f8fafc' }}>Distribusi Beban Pengeluaran</h3>
              </div>

              {expenseByCategory.length === 0 ? (
                <div style={{ color: isLight ? '#64748b' : '#94a3b8', textAlign: 'center', padding: '2rem', fontSize: '0.86rem' }}>
                  Belum ada catatan pengeluaran operasional.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {expenseByCategory.map((cat, idx) => (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                        <span style={{ fontWeight: 600, color: isLight ? '#0f172a' : '#f8fafc' }}>{cat.name}</span>
                        <span style={{ color: isLight ? '#64748b' : '#94a3b8', fontVariantNumeric: 'tabular-nums' }}>
                          {formatRupiah(cat.amount)} <strong style={{ color: isLight ? '#0f172a' : '#f8fafc' }}>({cat.percentage}%)</strong>
                        </span>
                      </div>
                      <div style={{ width: '100%', height: '7px', background: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{
                          width: `${cat.percentage}%`,
                          height: '100%',
                          background: idx === 0 ? 'var(--accent-danger)' : idx === 1 ? 'var(--accent-warning)' : 'var(--accent-primary)',
                          borderRadius: '4px'
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Financial Health Card */}
            <div className="card glass-panel" style={{
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderRadius: '16px',
              background: isLight ? '#ffffff' : '#0e1726',
              border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(148, 163, 184, 0.16)'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                  <CheckCircle2 size={17} color={isLight ? '#059669' : '#34d399'} />
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: isLight ? '#0f172a' : '#f8fafc' }}>Ringkasan Audit Finansial</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.84rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '6px', borderBottom: `1px solid ${isLight ? '#f1f5f9' : 'rgba(148, 163, 184, 0.14)'}` }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Total Tagihan Diterbitkan:</span>
                    <strong style={{ color: isLight ? '#0f172a' : '#f8fafc', fontVariantNumeric: 'tabular-nums' }}>{invoices.length} Tagihan</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '6px', borderBottom: `1px solid ${isLight ? '#f1f5f9' : 'rgba(148, 163, 184, 0.14)'}` }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Tagihan Lunas Diterima:</span>
                    <strong style={{ color: isLight ? '#059669' : '#34d399', fontVariantNumeric: 'tabular-nums' }}>{allPaidCount} ({formatRupiah(totalPemasukan)})</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '6px', borderBottom: `1px solid ${isLight ? '#f1f5f9' : 'rgba(148, 163, 184, 0.14)'}` }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Tagihan Belum Dilunasi:</span>
                    <strong style={{ color: isLight ? '#d97706' : '#fbbf24', fontVariantNumeric: 'tabular-nums' }}>{allUnpaidCount} ({formatRupiah(totalPending)})</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '6px', borderBottom: `1px solid ${isLight ? '#f1f5f9' : 'rgba(148, 163, 184, 0.14)'}` }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Total Beban Biaya:</span>
                    <strong style={{ color: 'var(--accent-danger)' }}>{formatRupiah(totalPengeluaran)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '4px' }}>
                    <span style={{ fontWeight: 700 }}>Profit Margin Kas:</span>
                    <strong style={{ color: labaBersih >= 0 ? '#34d399' : 'var(--accent-danger)', fontSize: '1rem' }}>
                      {totalPemasukan > 0 ? `${((labaBersih / totalPemasukan) * 100).toFixed(1)}%` : '0%'}
                    </strong>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem', display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => handleTabChange('tagihan')}
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                >
                  Kelola Tagihan →
                </button>
                <button
                  onClick={() => handleTabChange('pengeluaran')}
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                >
                  Kelola Pengeluaran →
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Tab Content 2: Tagihan Sewa */}
      {activeTab === 'tagihan' && user?.role !== 'staff' && (
        <div>
          {/* Tenant Self-Service Education Banner */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(37, 99, 235, 0.05) 100%)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            borderRadius: '14px',
            padding: '10px 14px',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.78rem',
            color: '#cbd5e1'
          }}>
            <AlertCircle size={18} color="#38bdf8" style={{ flexShrink: 0 }} />
            <span>
              <strong>Penghuni Bayar Mandiri dari HP:</strong> Setiap anak kost dapat langsung membuka tagihan dan membayar mandiri lewat akun mereka (via QRIS / Virtual Account). Anda <strong>tidak perlu</strong> mengirimkan QRIS manual. Tombol di bawah digunakan hanya jika anak kost membayar tunai di meja pengelola atau untuk pengujian di tempat.
            </span>
          </div>

          {invoices.length === 0 ? (
            <div className="card glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Belum ada riwayat tagihan terbit. Tagihan otomatis dibuat saat pengajuan sewa disetujui.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {invoices.map((inv) => {
                const isPaid = inv.status === 'lunas';
                return (
                  <div
                    key={inv.id}
                    className="card glass-panel"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '1.25rem',
                      borderLeft: `4px solid ${isPaid ? 'var(--accent-success)' : 'var(--accent-warning)'}`
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{inv.userName}</h3>
                        <span className="badge badge-primary">Kamar {inv.kamar}</span>
                        <span className={`badge ${isPaid ? 'badge-success' : 'badge-warning'}`}>
                          {isPaid ? 'LUNAS' : 'MENUNGGU PEMBAYARAN'}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <span>Sewa: {formatRupiah(inv.basePrice || inv.total || inv.amount)}</span>
                        {Number(inv.deposit) > 0 && <span>• Deposit: {formatRupiah(inv.deposit)}</span>}
                        {Number(inv.waterCost) > 0 && <span>• Air: {formatRupiah(inv.waterCost)}</span>}
                        <span>• Tanggal: {inv.date ? new Date(inv.date).toLocaleDateString('id-ID') : '-'}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>TOTAL TAGIHAN</span>
                        <strong style={{ fontSize: '1.2rem', color: isPaid ? 'var(--accent-success)' : 'var(--text-primary)' }}>
                          {formatRupiah(inv.total || inv.amount)}
                        </strong>
                      </div>

                      <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {!isPaid ? (
                          <>
                            <button
                              onClick={() => setPayInvoice(inv)}
                              className="btn btn-secondary btn-sm"
                              style={{ gap: '6px', fontSize: '0.76rem' }}
                              title="Tampilkan QRIS di layar meja pengelola jika anak kost bayar di tempat"
                            >
                              <QrCode size={13} /> QRIS Kasir
                            </button>
                            <button
                              onClick={() => handleVerify(inv.id, inv.userName, inv.kamar)}
                              className="btn btn-success btn-sm"
                              style={{ gap: '6px', fontSize: '0.76rem' }}
                              title="Tandai lunas jika anak kost bayar uang tunai fisik / transfer manual"
                            >
                              <CheckCircle size={13} /> Terima Tunai
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => setReceiptInvoiceId(inv.id)}
                            className="btn btn-secondary btn-sm"
                            style={{ gap: '6px', color: '#4ade80', borderColor: 'rgba(34, 197, 94, 0.4)' }}
                            title="Lihat Kuitansi Resmi"
                          >
                            <Receipt size={14} /> Kuitansi
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Content 3: Catatan Pengeluaran */}
      {activeTab === 'pengeluaran' && (
        <div>
          {expenses.length === 0 ? (
            <div className="card glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Belum ada catatan pengeluaran. Tekan tombol "Catat Pengeluaran" untuk menambahkan.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {expenses.map((exp) => (
                <div
                  key={exp.id}
                  className="card glass-panel"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1.1rem 1.25rem'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{exp.title || exp.description || 'Pengeluaran Operasional'}</h3>
                      <span className="badge badge-primary">{exp.category || 'Operasional'}</span>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginTop: '4px' }}>
                      Tanggal: {exp.date ? new Date(exp.date).toLocaleDateString('id-ID') : '-'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <strong style={{ fontSize: '1.15rem', color: 'var(--accent-danger)' }}>
                      - {formatRupiah(exp.amount)}
                    </strong>
                    <button
                      disabled={isAdminAccount}
                      onClick={() => handleDeleteExpense(exp.id, exp.title)}
                      className="btn btn-danger btn-sm no-print"
                      style={isAdminAccount ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
                      title={isAdminAccount ? 'Akses Admin: tidak diizinkan menghapus pengeluaran dana' : 'Hapus Pengeluaran'}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content 4: Otomasi Penagihan & Bank (Fintech Dunning & Reconcile) */}
      {activeTab === 'dunning' && user?.role !== 'staff' && (
        <FintechDunningAndReconcile
          user={user}
          kostUid={user?.kostUid}
          invoices={invoices}
          onRefreshInvoices={fetchData}
        />
      )}

      {/* Tab Content 5: Dompet & Escrow Promo Kasir (Hybrid Loyalty) */}
      {activeTab === 'escrow' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Header Banner */}
          <div style={{
            background: isLight ? '#ffffff' : '#1e293b',
            border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '16px',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            boxShadow: isLight ? '0 2px 8px rgba(0,0,0,0.04)' : '0 4px 16px rgba(0,0,0,0.2)'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{
                  background: '#dcfce7',
                  color: '#15803d',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: '6px',
                  border: '1px solid #86efac'
                }}>
                  HYBRID ESCROW ENGINE
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  Mitra: <strong>{escrowWallet.name || 'KostKu Cafe & Resto (Pusat)'}</strong>
                </span>
              </div>
              <h2 style={{ margin: '0 0 6px', fontSize: '1.25rem', fontWeight: 800 }}>
                Dompet & Escrow Promo Kasir
              </h2>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: '640px', lineHeight: 1.4 }}>
                Sistem mengelola pemotongan biaya admin berjenjang (Rp 25 flat dasar + Rp 75 dana promo tertahan). Dana promo yang tidak diklaim pelanggan hingga batas waktu (D+1 23:59 WIB) otomatis dikembalikan ke saldo aktif Anda setiap pukul 00:01 WIB.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                disabled={escrowLoading}
                onClick={fetchEscrowWallet}
                className="btn btn-secondary btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <RefreshCw size={14} className={escrowLoading ? 'animate-spin' : ''} />
                <span>Refresh</span>
              </button>

              <button
                type="button"
                disabled={settlementExecuting}
                onClick={handleRunBatchSettlement}
                style={{
                  padding: '9px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  cursor: settlementExecuting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 2px 8px rgba(245, 158, 11, 0.3)'
                }}
              >
                <Clock size={15} />
                <span>{settlementExecuting ? 'Memproses Settlement...' : 'Jalankan Batch Settlement (Cron 00:01)'}</span>
              </button>
            </div>
          </div>

          {/* Feedback Alert Banner */}
          {settlementFeedback && (() => {
            const isSuccess = /^sukses/i.test(settlementFeedback);
            const isInfo = /^info|^tidak ada nota/i.test(settlementFeedback);
            return (
              <div style={{
                padding: '12px 16px',
                borderRadius: '12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                background: isSuccess ? '#dcfce7' : isInfo ? '#eff6ff' : '#fee2e2',
                color: isSuccess ? '#166534' : isInfo ? '#1e40af' : '#991b1b',
                border: `1px solid ${isSuccess ? '#86efac' : isInfo ? '#bfdbfe' : '#fca5a5'}`
              }}>
                {settlementFeedback}
              </div>
            );
          })()}

          {/* 3 Top Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px'
          }}>
            {/* Card 1: Saldo Aktif (Bisa Ditarik Kapan Saja) */}
            <div style={{
              background: isLight ? '#ffffff' : '#1e293b',
              border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '16px',
              padding: '18px',
              boxShadow: isLight ? '0 2px 8px rgba(0,0,0,0.04)' : '0 4px 16px rgba(0,0,0,0.2)',
              position: 'relative'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  Saldo Aktif (Bisa Ditarik)
                </span>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: '#dcfce7',
                  color: '#16a34a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Wallet size={18} />
                </div>
              </div>

              <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#16a34a', marginBottom: '4px' }}>
                {formatRupiah(escrowWallet.available_balance)}
              </div>

              <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                Dapat ditarik kapan saja ke rekening bank mitra tanpa batas penahanan.
              </div>

              <button
                type="button"
                data-testid="keuangan-payout-btn"
                disabled={!canDisburse}
                onClick={handleOpenPayoutModal}
                style={{
                  width: '100%',
                  padding: '9px',
                  borderRadius: '10px',
                  border: !canDisburse ? '1px solid rgba(148, 163, 184, 0.35)' : 'none',
                  background: !canDisburse
                    ? (isLight ? '#e2e8f0' : '#334155')
                    : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: !canDisburse ? (isLight ? '#64748b' : '#94a3b8') : '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  cursor: !canDisburse ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
                title={!canDisburse ? 'Akses Admin: tidak diizinkan mencairkan atau mengeluarkan dana' : 'Tarik Dana ke Rekening Bank'}
              >
                <ArrowUpRight size={15} />
                <span>{!canDisburse ? 'Tarik Dana Dibatasi (Khusus Pemilik)' : 'Tarik Dana ke Rekening Bank'}</span>
              </button>
            </div>

            {/* Card 2: Dana Promo Tertahan (Rp 75/nota) with Tooltip */}
            <div style={{
              background: isLight ? '#ffffff' : '#1e293b',
              border: `1.5px solid #f59e0b`,
              borderRadius: '16px',
              padding: '18px',
              boxShadow: isLight ? '0 2px 8px rgba(245, 158, 11, 0.08)' : '0 4px 16px rgba(0,0,0,0.2)',
              position: 'relative'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#d97706' }}>
                    Dana Promo Tertahan
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowEscrowTooltip(!showEscrowTooltip)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      color: '#d97706',
                      display: 'flex'
                    }}
                    title="Penjelasan Dana Promo Tertahan"
                  >
                    <Info size={14} />
                  </button>
                </div>

                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: '#fef3c7',
                  color: '#d97706',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Clock size={18} />
                </div>
              </div>

              <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#d97706', marginBottom: '4px' }}>
                {formatRupiah(escrowWallet.held_promo_balance)}
              </div>

              <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                Total: <strong>{escrowWallet.pendingClaimsCount || 0} nota pending</strong> x Rp 75
              </div>

              {/* Tooltip Box */}
              <div style={{
                background: isLight ? '#fffbeb' : 'rgba(245, 158, 11, 0.1)',
                border: '1px solid #fde68a',
                borderRadius: '10px',
                padding: '9px 12px',
                fontSize: '0.72rem',
                color: isLight ? '#92400e' : '#fde68a',
                lineHeight: 1.4
              }}>
                <strong>Aturan Escrow:</strong> Dana Rp 75/nota ditahan sementara selama masa klaim pelanggan. Jika pelanggan tidak mengklaim poin sampai besok 23:59 WIB, dana ini otomatis dikembalikan ke saldo aktif Anda pada pukul 00:01 WIB.
              </div>
            </div>

            {/* Card 3: Ringkasan Klaim Struk */}
            <div style={{
              background: isLight ? '#ffffff' : '#1e293b',
              border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '16px',
              padding: '18px',
              boxShadow: isLight ? '0 2px 8px rgba(0,0,0,0.04)' : '0 4px 16px rgba(0,0,0,0.2)'
            }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '12px' }}>
                Statistik Klaim Struk Kasir
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '7px 10px',
                  background: isLight ? '#f8fafc' : 'rgba(255,255,255,0.04)',
                  borderRadius: '8px',
                  fontSize: '0.76rem'
                }}>
                  <span style={{ color: '#d97706', fontWeight: 700 }}>Menunggu Klaim (Pending):</span>
                  <strong>{escrowWallet.pendingClaimsCount || 0} Nota</strong>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '7px 10px',
                  background: isLight ? '#f8fafc' : 'rgba(255,255,255,0.04)',
                  borderRadius: '8px',
                  fontSize: '0.76rem'
                }}>
                  <span style={{ color: '#16a34a', fontWeight: 700 }}>Poin Diklaim Pelanggan:</span>
                  <strong>{escrowWallet.claimedCount || 0} Nota</strong>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '7px 10px',
                  background: isLight ? '#f8fafc' : 'rgba(255,255,255,0.04)',
                  borderRadius: '8px',
                  fontSize: '0.76rem'
                }}>
                  <span style={{ color: '#2563eb', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}><RotateCcw size={13} /> Tidak Diklaim (Refund Saldo):</span>
                  <strong>{escrowWallet.expiredCount || 0} Nota</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Table: Riwayat Nota & Status Klaim */}
          <div style={{
            background: isLight ? '#ffffff' : '#1e293b',
            border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '16px',
            padding: '18px',
            boxShadow: isLight ? '0 2px 8px rgba(0,0,0,0.04)' : '0 4px 16px rgba(0,0,0,0.2)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '14px'
            }}>
              <div>
                <h3 style={{ margin: '0 0 3px', fontSize: '1.05rem', fontWeight: 800 }}>
                  Riwayat Nota & Status Escrow
                </h3>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  Daftar transaksi kasir dengan kode unik QR klaim poin loyalitas.
                </span>
              </div>

              {/* Status Filter Chips */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {[
                  { id: 'ALL', label: `Semua (${escrowClaims.length})` },
                  { id: 'PENDING', label: `Menunggu Klaim (${escrowClaims.filter(c => c.status === 'PENDING').length})` },
                  { id: 'CLAIMED', label: `Diklaim (${escrowClaims.filter(c => c.status === 'CLAIMED').length})` },
                  { id: 'EXPIRED', label: `Tidak Diklaim / Refund (${escrowClaims.filter(c => c.status === 'EXPIRED').length})` }
                ].map(f => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setClaimFilter(f.id)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '8px',
                      border: 'none',
                      background: claimFilter === f.id ? 'var(--accent-primary)' : isLight ? '#f1f5f9' : '#334155',
                      color: claimFilter === f.id ? '#ffffff' : 'var(--text-secondary)',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Claims Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                <thead>
                  <tr style={{
                    borderBottom: `1px solid ${isLight ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
                    color: 'var(--text-secondary)',
                    textAlign: 'left'
                  }}>
                    <th style={{ padding: '10px 12px' }}>Faktur & Waktu</th>
                    <th style={{ padding: '10px 12px' }}>Total Belanja</th>
                    <th style={{ padding: '10px 12px' }}>Biaya Admin</th>
                    <th style={{ padding: '10px 12px' }}>Batas Klaim (D+1 23:59)</th>
                    <th style={{ padding: '10px 12px' }}>Status Klaim & Escrow</th>
                    <th style={{ padding: '10px 12px', textAlign: 'center' }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {escrowClaims
                    .filter(c => claimFilter === 'ALL' || c.status === claimFilter)
                    .map((claim, idx) => (
                      <tr
                        key={idx}
                        style={{
                          borderBottom: `1px solid ${isLight ? '#f1f5f9' : 'rgba(255,255,255,0.04)'}`
                        }}
                      >
                        <td style={{ padding: '10px 12px' }}>
                          <strong style={{ color: 'var(--text-primary)' }}>{claim.invoice_number}</strong>
                          <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
                            {new Date(claim.createdAt).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}
                          </div>
                        </td>

                        <td style={{ padding: '10px 12px', fontWeight: 800 }}>
                          {formatRupiah(claim.total_amount)}
                        </td>

                        <td style={{ padding: '10px 12px' }}>
                          <div style={{ fontSize: '0.74rem' }}>
                            Rp 25 (Platform) + <span style={{ color: '#d97706', fontWeight: 700 }}>Rp 75 (Promo)</span>
                          </div>
                        </td>

                        <td style={{ padding: '10px 12px' }}>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                            {new Date(claim.claim_deadline).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })} WIB
                          </div>
                        </td>

                        <td style={{ padding: '10px 12px' }}>
                          {claim.status === 'PENDING' && (
                            <span style={{
                              background: '#fef3c7',
                              color: '#92400e',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              fontWeight: 800,
                              fontSize: '0.68rem',
                              border: '1px solid #fde68a'
                            }}>
                              Menunggu Klaim Pelanggan
                            </span>
                          )}
                          {claim.status === 'CLAIMED' && (
                            <span style={{
                              background: '#dcfce7',
                              color: '#15803d',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              fontWeight: 800,
                              fontSize: '0.68rem',
                              border: '1px solid #86efac'
                            }}>
                              Poin Diklaim (Rp 100)
                            </span>
                          )}
                          {claim.status === 'EXPIRED' && (
                            <span style={{
                              background: '#eff6ff',
                              color: '#1e40af',
                              padding: '3px 8px',
                              borderRadius: '6px',
                              fontWeight: 800,
                              fontSize: '0.68rem',
                              border: '1px solid #bfdbfe'
                            }}>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><RotateCcw size={12} /> Poin Tidak Diklaim (Kembali Rp 75)</span>
                            </span>
                          )}
                        </td>

                        <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                          <Link
                            to={`/claim?token=${claim.claim_token}`}
                            target="_blank"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '5px 9px',
                              borderRadius: '6px',
                              background: isLight ? '#f1f5f9' : '#334155',
                              color: 'var(--accent-primary)',
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              textDecoration: 'none'
                            }}
                          >
                            <span>Test Klaim</span>
                            <ExternalLink size={12} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  {escrowClaims.length === 0 && (
                    <tr>
                      <td colSpan={6} style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                        Belum ada transaksi struk kasir yang diterbitkan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table: Mutasi Saldo & Refund Ledger */}
          <div style={{
            background: isLight ? '#ffffff' : '#1e293b',
            border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '16px',
            padding: '18px',
            boxShadow: isLight ? '0 2px 8px rgba(0,0,0,0.04)' : '0 4px 16px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '1rem', fontWeight: 800 }}>
              Mutasi Saldo Escrow & Refund
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {escrowMutations.map((mut, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    background: isLight ? '#f8fafc' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${isLight ? '#e2e8f0' : 'rgba(255,255,255,0.05)'}`,
                    fontSize: '0.76rem'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                      {mut.description}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
                      {new Date(mut.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })} • ID: {mut.id}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontWeight: 900,
                      fontSize: '0.85rem',
                      color: mut.amount > 0 ? '#16a34a' : '#d97706'
                    }}>
                      {mut.amount > 0 ? `+${formatRupiah(mut.amount)}` : formatRupiah(mut.amount)}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
                      Saldo: {formatRupiah(mut.balance_after)}
                    </div>
                  </div>
                </div>
              ))}
              {escrowMutations.length === 0 && (
                <div style={{ padding: '16px', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  Belum ada catatan mutasi saldo promo.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Expense Modal */}
      {showExpenseModal && createPortal(
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflowY: 'auto',
            zIndex: 999999,
            padding: '1rem'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) setShowExpenseModal(false);
          }}
        >
          <div className="card glass-panel" style={{ maxWidth: '440px', width: '100%', maxHeight: '90dvh', overflowY: 'auto', margin: 'auto', padding: '1.75rem', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Catat Pengeluaran Baru</h3>
              <button onClick={() => setShowExpenseModal(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddExpense} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  Keterangan Pengeluaran:
                </label>
                <input 
                  type="text" 
                  className="input-field" 
                  required
                  placeholder="Contoh: Tagihan Listrik PLN / Token"
                  value={newExp.title}
                  onChange={e => setNewExp({ ...newExp, title: e.target.value })}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  Jumlah (Nominal Rp):
                </label>
                <input 
                  type="number" 
                  className="input-field" 
                  required
                  placeholder="Contoh: 350000"
                  value={newExp.amount}
                  onChange={e => setNewExp({ ...newExp, amount: e.target.value })}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', color: 'var(--text-secondary)' }}>
                  Kategori:
                </label>
                <select 
                  className="input-field"
                  value={newExp.category}
                  onChange={e => setNewExp({ ...newExp, category: e.target.value })}
                  style={{ background: '#0f172a', color: 'white' }}
                >
                  <option value="Listrik">Listrik & PLN</option>
                  <option value="Air">Air & PDAM</option>
                  <option value="Kebersihan">Kebersihan & Sampah</option>
                  <option value="Maintenance">Perbaikan & Perawatan</option>
                  <option value="Gaji">Gaji Karyawan</option>
                  <option value="Internet">Internet / WiFi</option>
                  <option value="Operasional">Operasional Lainnya</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowExpenseModal(false)} style={{ flex: 1 }}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={submitting} style={{ flex: 1 }}>
                  {submitting ? 'Menyimpan...' : 'Simpan Pengeluaran'}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Upgrade Modals */}
      {payInvoice && (
        <PaymentGatewayModal
          isOpen={!!payInvoice}
          onClose={() => setPayInvoice(null)}
          invoice={payInvoice}
          user={user}
          onPaymentSuccess={(paidInv) => {
            fetchData();
            const rentAmt = Number(paidInv?.total || paidInv?.amount || payInvoice?.total || payInvoice?.amount || 1650000);
            setUnifiedWallet(prev => {
              const updated = {
                ...prev,
                owner_commission_balance: (Number(prev.owner_commission_balance) || 0) + rentAmt
              };
              localStorage.setItem('kostku_unified_wallet', JSON.stringify(updated));
              window.dispatchEvent(new Event('kostku_wallet_updated'));
              return updated;
            });
          }}
          onOpenReceipt={(invId) => {
            setReceiptInvoiceId(invId);
          }}
        />
      )}

      {receiptInvoiceId && (
        <DigitalReceiptModal
          isOpen={!!receiptInvoiceId}
          onClose={() => setReceiptInvoiceId(null)}
          invoiceId={receiptInvoiceId}
        />
      )}

      {/* Payout 1 Pintu Modal - TriPay Disbursement Gateway */}
      {showPayoutModal && createPortal(
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: isLight ? 'rgba(15, 23, 42, 0.45)' : 'rgba(5, 10, 20, 0.88)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflowY: 'auto',
            zIndex: 999999,
            padding: '1rem'
          }}
          className="animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget && !payoutExecuting) setShowPayoutModal(false);
          }}
        >
          <div id="payout-modal-dialog" style={{
            background: isLight ? '#ffffff' : '#0a101f',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(56, 189, 248, 0.35)',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '520px',
            padding: '1.75rem',
            boxShadow: isLight ? '0 20px 40px rgba(0, 0, 0, 0.1)' : '0 25px 70px -15px rgba(0, 0, 0, 0.9)',
            maxHeight: '90dvh',
            overflowY: 'auto',
            margin: 'auto'
          }}>
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '12px',
                  background: isLight ? '#e0f2fe' : 'rgba(56, 189, 248, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: isLight ? '1px solid #bae6fd' : '1px solid rgba(56, 189, 248, 0.3)'
                }}>
                  <Wallet size={20} color="#0284c7" />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: isLight ? '#0f172a' : 'white' }}>
                    Pencairan Dana (TriPay &amp; Bank Transfer)
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                    <span style={{
                      fontSize: '0.68rem',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: isLight ? 'rgba(2, 132, 199, 0.12)' : 'rgba(56, 189, 248, 0.18)',
                      color: isLight ? '#0284c7' : '#38bdf8',
                      border: isLight ? '1px solid rgba(2, 132, 199, 0.25)' : '1px solid rgba(56, 189, 248, 0.4)',
                      fontWeight: 700
                    }}>
                      TRIPAY DISBURSEMENT GATEWAY
                    </span>
                    <span style={{ fontSize: '0.7rem', color: isLight ? '#64748b' : '#94a3b8' }}>Kliring Bank Indonesia</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowPayoutModal(false);
                  setPayoutStep('form');
                }}
                style={{
                  background: isLight ? '#f1f5f9' : 'rgba(255, 255, 255, 0.05)',
                  border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.1)',
                  color: isLight ? '#64748b' : '#94a3b8',
                  cursor: 'pointer',
                  borderRadius: '8px',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Security & Official Settlement Banner */}
            <div style={{
              background: isLight ? 'rgba(2, 132, 199, 0.08)' : 'rgba(56, 189, 248, 0.08)',
              border: isLight ? '1px solid rgba(2, 132, 199, 0.25)' : '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '14px',
              padding: '12px 14px',
              marginBottom: '1.25rem',
              display: 'flex',
              gap: '10px'
            }}>
              <ShieldCheck size={20} color={isLight ? '#0284c7' : '#38bdf8'} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: '0.78rem', color: isLight ? '#334155' : '#cbd5e1', lineHeight: '1.45' }}>
                <strong style={{ color: isLight ? '#0284c7' : '#38bdf8', display: 'block', marginBottom: '2px' }}>
                  Pencairan Resmi TriPay &amp; Jaringan Kliring Bank Indonesia
                </strong>
                Dana sewa kamar dan komisi langsung ditransfer ke rekening bank terdaftar Anda secara aman &amp; instan via BI-FAST / Real-Time Bank Settlement.
              </div>
            </div>

            {/* STEP 1: FORM INPUT */}
            {payoutStep === 'form' && (
              <>
                <div style={{
                  background: isLight ? '#f0f9ff' : 'rgba(56, 189, 248, 0.08)',
                  border: isLight ? '1px solid #bae6fd' : '1px solid rgba(56, 189, 248, 0.25)',
                  borderRadius: '14px',
                  padding: '14px',
                  marginBottom: '1.25rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.74rem', color: isLight ? '#475569' : '#94a3b8' }}>Total Dana Ditarik (Owner + Mitra):</span>
                    <span style={{ fontSize: '0.7rem', color: isLight ? '#15803d' : '#10b981', background: isLight ? '#dcfce7' : 'rgba(16, 185, 129, 0.1)', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>
                      Single-Node Settlement
                    </span>
                  </div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 900, color: isLight ? '#0284c7' : '#38bdf8', marginTop: '4px', fontFamily: 'monospace' }}>
                    Rp {((Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0)).toLocaleString('id-ID')}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: isLight ? '#64748b' : '#94a3b8', marginTop: '6px', borderTop: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.08)', paddingTop: '6px' }}>
                    <span>Komisi Owner: <strong>Rp {(Number(unifiedWallet.owner_commission_balance) || 0).toLocaleString('id-ID')}</strong></span>
                    <span>Escrow Mitra: <strong>Rp {(Number(unifiedWallet.mitra_escrow_balance) || 0).toLocaleString('id-ID')}</strong></span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '1.25rem' }}>
                  {/* Input Nominal Penarikan Dana (WD) */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                      <label style={{ fontSize: '0.78rem', color: isLight ? '#1e293b' : '#f1f5f9', fontWeight: 700 }}>
                        Nominal Penarikan Dana (WD):
                      </label>
                      <button
                        type="button"
                        onClick={() => setWithdrawAmount((Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0))}
                        style={{
                          background: isLight ? 'rgba(2, 132, 199, 0.1)' : 'rgba(56, 189, 248, 0.15)',
                          border: isLight ? '1px solid rgba(2, 132, 199, 0.3)' : '1px solid rgba(56, 189, 248, 0.35)',
                          color: isLight ? '#0284c7' : '#38bdf8',
                          fontSize: '0.72rem',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontWeight: 700
                        }}
                      >
                        Tarik Semua (Max)
                      </button>
                    </div>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                      <span style={{
                        position: 'absolute',
                        left: '12px',
                        fontSize: '1rem',
                        fontWeight: 900,
                        color: isLight ? '#0284c7' : '#38bdf8'
                      }}>
                        Rp
                      </span>
                      <input
                        type="number"
                        min={10000}
                        max={(Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0)}
                        value={withdrawAmount || ''}
                        onChange={e => setWithdrawAmount(Math.max(0, Number(e.target.value)))}
                        placeholder="Contoh: 100000"
                        style={{
                          width: '100%',
                          padding: '11px 12px 11px 44px',
                          fontSize: '1.05rem',
                          fontWeight: 900,
                          borderRadius: '10px',
                          border: isLight ? '1px solid #94a3b8' : '1px solid rgba(56, 189, 248, 0.35)',
                          background: isLight ? '#f8fafc' : 'rgba(15, 23, 42, 0.9)',
                          color: isLight ? '#0f172a' : '#ffffff',
                          fontFamily: 'monospace'
                        }}
                      />
                    </div>

                    {/* Quick Preset Buttons */}
                    <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                      {[50000, 100000, 200000].map(amt => {
                        const totalAvail = (Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0);
                        const isSelected = withdrawAmount === amt;
                        return (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setWithdrawAmount(amt)}
                            disabled={amt > totalAvail}
                            style={{
                              background: isSelected 
                                ? (isLight ? '#0284c7' : '#38bdf8') 
                                : (isLight ? '#f1f5f9' : 'rgba(255, 255, 255, 0.05)'),
                              color: isSelected 
                                ? '#ffffff' 
                                : (isLight ? '#334155' : '#cbd5e1'),
                              border: isLight ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.1)',
                              borderRadius: '6px',
                              padding: '3px 8px',
                              fontSize: '0.72rem',
                              cursor: amt > totalAvail ? 'not-allowed' : 'pointer',
                              opacity: amt > totalAvail ? 0.4 : 1,
                              fontWeight: 700
                            }}
                          >
                            Rp {amt.toLocaleString('id-ID')}
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: isLight ? '#64748b' : '#94a3b8', marginTop: '4px' }}>
                      <span>Min: <strong>Rp 10.000</strong></span>
                      <span>Maks: <strong>Rp {((Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0)).toLocaleString('id-ID')}</strong></span>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: isLight ? '#334155' : '#cbd5e1', marginBottom: '4px', fontWeight: 600 }}>
                      Bank Tujuan Transfer:
                    </label>
                    <select
                      value={payoutBank.bank_name}
                      onChange={e => setPayoutBank({ ...payoutBank, bank_name: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        fontSize: '0.85rem',
                        borderRadius: '10px',
                        border: isLight ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.15)',
                        background: isLight ? '#f8fafc' : 'rgba(15, 23, 42, 0.8)',
                        color: isLight ? '#0f172a' : '#f8fafc'
                      }}
                    >
                      <option value="BCA">BCA (Bank Central Asia)</option>
                      <option value="Mandiri">Bank Mandiri</option>
                      <option value="BRI">BRI (Bank Rakyat Indonesia)</option>
                      <option value="BNI">BNI (Bank Negara Indonesia)</option>
                      <option value="CIMB">CIMB Niaga</option>
                      <option value="Permata">Bank Permata</option>
                      <option value="BSI">BSI (Bank Syariah Indonesia)</option>
                    </select>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <label style={{ fontSize: '0.78rem', color: isLight ? '#334155' : '#cbd5e1', fontWeight: 600 }}>
                        Nomor Rekening Tujuan:
                      </label>
                      <button
                        type="button"
                        onClick={handleInquiryBank}
                        disabled={inquiryLoading}
                        style={{
                          background: isLight ? 'rgba(2, 132, 199, 0.1)' : 'rgba(56, 189, 248, 0.15)',
                          border: isLight ? '1px solid rgba(2, 132, 199, 0.3)' : '1px solid rgba(56, 189, 248, 0.3)',
                          color: isLight ? '#0284c7' : '#38bdf8',
                          fontSize: '0.72rem',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontWeight: 700
                        }}
                      >
                        {inquiryLoading ? <RefreshCw size={12} className="animate-spin" /> : <Search size={12} />}
                        {inquiryLoading ? 'Mengecek...' : 'Cek Rekening via TriPay'}
                      </button>
                    </div>
                    <input
                      type="text"
                      value={payoutBank.account_number}
                      onChange={e => {
                        setPayoutBank({ ...payoutBank, account_number: e.target.value });
                        setInquiryResult(null);
                      }}
                      placeholder="Contoh: 8830192831"
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        fontSize: '0.85rem',
                        borderRadius: '10px',
                        border: isLight ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.15)',
                        background: isLight ? '#f8fafc' : 'rgba(15, 23, 42, 0.8)',
                        color: isLight ? '#0f172a' : '#f8fafc'
                      }}
                    />
                    {inquiryResult && (
                      <div style={{ marginTop: '6px', display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '0.75rem', fontWeight: 600 }}>
                        <ShieldCheck size={14} />
                        <span>✓ Rekening Terverifikasi TriPay: <strong>{inquiryResult.account_holder}</strong></span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', color: isLight ? '#334155' : '#cbd5e1', marginBottom: '4px', fontWeight: 600 }}>
                      Nama Pemilik Rekening:
                    </label>
                    <input
                      type="text"
                      value={payoutBank.account_holder}
                      onChange={e => setPayoutBank({ ...payoutBank, account_holder: e.target.value })}
                      placeholder="Nama di buku rekening"
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        fontSize: '0.85rem',
                        borderRadius: '10px',
                        border: isLight ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.15)',
                        background: isLight ? '#f8fafc' : 'rgba(15, 23, 42, 0.8)',
                        color: isLight ? '#0f172a' : '#f8fafc'
                      }}
                    />
                  </div>

                  {/* Ringkasan Penarikan Dana */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    background: isLight ? '#f8fafc' : 'rgba(255, 255, 255, 0.03)',
                    border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.06)',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    fontSize: '0.76rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: isLight ? '#475569' : '#94a3b8' }}>Biaya Transfer TriPay (Disbursement):</span>
                      <span style={{ color: isLight ? '#b91c1c' : '#f87171', fontWeight: 700, fontFamily: 'monospace' }}>
                        - Rp {TRIPAY_DISBURSEMENT_FEE.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.06)', paddingTop: '6px' }}>
                      <span style={{ color: isLight ? '#334155' : '#cbd5e1', fontWeight: 600 }}>Total Bersih Masuk ke Rekening:</span>
                      <span style={{ color: isLight ? '#0284c7' : '#38bdf8', fontWeight: 800, fontSize: '0.95rem', fontFamily: 'monospace' }}>
                        Rp {Math.max(0, (Number(withdrawAmount) || 0) - TRIPAY_DISBURSEMENT_FEE).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setShowPayoutModal(false)}
                    className="btn btn-secondary"
                    style={{
                      flex: 1,
                      fontSize: '0.82rem',
                      background: isLight ? '#f1f5f9' : 'rgba(255, 255, 255, 0.05)',
                      color: isLight ? '#334155' : '#cbd5e1',
                      border: isLight ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleExecutePayout}
                    disabled={
                      payoutExecuting || 
                      (Number(withdrawAmount) || 0) < 10000 || 
                      (Number(withdrawAmount) || 0) > ((Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0))
                    }
                    className="btn btn-primary"
                    style={{
                      flex: 2,
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      color: 'white',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '10px',
                      opacity: (payoutExecuting || (Number(withdrawAmount) || 0) < 10000 || (Number(withdrawAmount) || 0) > ((Number(unifiedWallet.owner_commission_balance) || 0) + (Number(unifiedWallet.mitra_escrow_balance) || 0))) ? 0.6 : 1
                    }}
                  >
                    Kirim Payout Real-Time (TriPay)
                  </button>
                </div>
              </>
            )}

            {/* STEP 2: PROCESSING ANIMATION */}
            {payoutStep === 'processing' && (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: isLight ? '#e0f2fe' : 'rgba(56, 189, 248, 0.1)',
                  border: '2px solid #0284c7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.25rem'
                }}>
                  <RefreshCw size={28} color={isLight ? '#0284c7' : '#38bdf8'} className="animate-spin" />
                </div>
                <h4 style={{ color: isLight ? '#0f172a' : 'white', margin: '0 0 6px', fontSize: '1.1rem', fontWeight: 800 }}>
                  Memproses Transfer TriPay Payout...
                </h4>
                <p style={{ color: isLight ? '#64748b' : '#94a3b8', fontSize: '0.78rem', margin: '0 0 1.25rem' }}>
                  Menghubungkan ke TriPay Disbursement Gateway (Real-Time Settlement)
                </p>

                <div style={{
                  background: isLight ? '#f8fafc' : 'rgba(15, 23, 42, 0.7)',
                  border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  padding: '12px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '0.74rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981' }}>
                    <CheckCircle2 size={14} />
                    <span>Inquiry rekening {payoutBank.bank_name} {payoutBank.account_number}: Terverifikasi</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: isLight ? '#0284c7' : '#38bdf8' }}>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Mengirim payload disbursement ke TriPay Engine...</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: isLight ? '#64748b' : '#94a3b8' }}>
                    <Clock size={14} />
                    <span>Update Single-Node Settlement Wallet KostKu</span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: TRIPAY OFFICIAL RECEIPT */}
            {payoutStep === 'receipt' && (
              <div>
                <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: isLight ? '#dcfce7' : 'rgba(16, 185, 129, 0.15)',
                    border: '2px solid #10b981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 10px'
                  }}>
                    <CheckCircle2 size={32} color="#10b981" />
                  </div>
                  <h4 style={{ color: isLight ? '#0f172a' : 'white', margin: '0 0 4px', fontSize: '1.15rem', fontWeight: 800 }}>
                    Transfer Berhasil!
                  </h4>
                  <span style={{ fontSize: '0.74rem', color: isLight ? '#64748b' : '#94a3b8' }}>
                    ID Transaksi TriPay: <strong style={{ color: isLight ? '#0284c7' : '#38bdf8', fontFamily: 'monospace' }}>{payoutReceipt?.id || 'TRIPAY-DISB-SUCCESS'}</strong>
                  </span>
                </div>

                {/* Receipt Card */}
                <div style={{
                  background: isLight ? '#f8fafc' : 'rgba(15, 23, 42, 0.8)',
                  border: isLight ? '1px solid #cbd5e1' : '1px dashed rgba(56, 189, 248, 0.4)',
                  borderRadius: '16px',
                  padding: '16px',
                  marginBottom: '1.25rem',
                  fontSize: '0.8rem',
                  color: isLight ? '#334155' : '#cbd5e1'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Bank Tujuan:</span>
                    <strong style={{ color: isLight ? '#0f172a' : 'white' }}>{payoutBank.bank_name}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Nomor Rekening:</span>
                    <span style={{ fontFamily: 'monospace', color: isLight ? '#0f172a' : 'white' }}>{payoutBank.account_number}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Nama Penerima:</span>
                    <strong style={{ color: '#10b981' }}>{payoutReceipt?.account_holder || payoutBank.account_holder}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Nominal Penarikan:</span>
                    <strong style={{ color: isLight ? '#0f172a' : 'white', fontSize: '0.9rem', fontFamily: 'monospace' }}>
                      Rp {(payoutReceipt?.amount || 0).toLocaleString('id-ID')}
                    </strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Biaya Transfer TriPay:</span>
                    <span style={{ color: isLight ? '#b91c1c' : '#f87171', fontWeight: 600, fontFamily: 'monospace' }}>
                      - Rp {(payoutReceipt?.fee !== undefined ? payoutReceipt.fee : TRIPAY_DISBURSEMENT_FEE).toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', borderTop: isLight ? '1px dashed #e2e8f0' : '1px dashed rgba(255,255,255,0.1)', paddingTop: '6px' }}>
                    <span style={{ color: isLight ? '#334155' : '#cbd5e1', fontWeight: 700 }}>Total Bersih Diterima:</span>
                    <strong style={{ color: isLight ? '#0284c7' : '#38bdf8', fontSize: '0.98rem', fontFamily: 'monospace' }}>
                      Rp {Math.max(0, (payoutReceipt?.amount || 0) - (payoutReceipt?.fee !== undefined ? payoutReceipt.fee : TRIPAY_DISBURSEMENT_FEE)).toLocaleString('id-ID')}
                    </strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Waktu Selesai:</span>
                    <span style={{ fontSize: '0.74rem', color: isLight ? '#0f172a' : '#cbd5e1' }}>{payoutReceipt?.timestamp || new Date().toLocaleString('id-ID')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: isLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.08)', paddingTop: '8px' }}>
                    <span style={{ color: isLight ? '#64748b' : '#94a3b8' }}>Status TriPay:</span>
                    <span style={{ color: '#10b981', fontWeight: 800, background: isLight ? '#dcfce7' : 'rgba(16, 185, 129, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                      DONE (BERHASIL TRIPAY)
                    </span>
                  </div>
                </div>

                <div style={{
                  background: isLight ? 'rgba(2, 132, 199, 0.08)' : 'rgba(56, 189, 248, 0.08)',
                  borderRadius: '10px',
                  padding: '10px',
                  marginBottom: '1.25rem',
                  fontSize: '0.74rem',
                  color: isLight ? '#334155' : '#94a3b8',
                  lineHeight: '1.45',
                  border: isLight ? '1px solid rgba(2, 132, 199, 0.2)' : 'none'
                }}>
                  <strong>Catatan:</strong> Pencairan dana diproses secara real-time melalui jaringan TriPay Disbursement &amp; BI-FAST langsung ke rekening bank tujuan Anda.
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn btn-secondary"
                    style={{
                      flex: 1,
                      fontSize: '0.82rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      background: isLight ? '#f1f5f9' : 'rgba(255, 255, 255, 0.05)',
                      color: isLight ? '#334155' : '#cbd5e1',
                      border: isLight ? '1px solid #cbd5e1' : '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    <Printer size={14} /> Cetak Bukti
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPayoutModal(false);
                      setPayoutStep('form');
                    }}
                    className="btn btn-primary"
                    style={{
                      flex: 1,
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '10px'
                    }}
                  >
                    Selesai
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* Setor ke Mitra Modal */}
      {showSetorModal && createPortal(
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: isLight ? 'rgba(15, 23, 42, 0.45)' : 'rgba(5, 10, 20, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflowY: 'auto',
            zIndex: 999999,
            padding: '1rem'
          }}
          className="animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSetorModal(false);
          }}
        >
          <div style={{
            background: isLight ? '#ffffff' : '#0a101f',
            border: isLight ? '1px solid #e2e8f0' : '1px solid rgba(34, 197, 94, 0.35)',
            borderRadius: '20px',
            width: '100%',
            maxWidth: '440px',
            maxHeight: '90dvh',
            overflowY: 'auto',
            margin: 'auto',
            padding: '1.5rem',
            boxShadow: isLight ? '0 20px 40px rgba(0, 0, 0, 0.1)' : '0 25px 65px -15px rgba(0, 0, 0, 0.85)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={20} color="#22c55e" />
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: isLight ? '#0f172a' : 'white' }}>
                  Konfirmasi Setor Titipan Mitra
                </h3>
              </div>
              <button
                onClick={() => setShowSetorModal(false)}
                style={{ background: 'transparent', border: 'none', color: isLight ? '#64748b' : '#94a3b8', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{
              background: isLight ? '#f0fdf4' : 'rgba(34, 197, 94, 0.08)',
              border: isLight ? '1px solid #bbf7d0' : '1px solid rgba(34, 197, 94, 0.25)',
              borderRadius: '12px',
              padding: '12px',
              marginBottom: '1.25rem'
            }}>
              <span style={{ fontSize: '0.74rem', color: isLight ? '#64748b' : '#94a3b8', display: 'block' }}>Total Titipan Escrow Mitra:</span>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, color: isLight ? '#15803d' : '#4ade80', marginTop: '2px', fontFamily: 'monospace' }}>
                Rp {(Number(unifiedWallet.mitra_escrow_balance) || 0).toLocaleString('id-ID')}
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '0.72rem', color: isLight ? '#475569' : '#94a3b8', lineHeight: 1.4 }}>
                Konfirmasi bahwa uang titipan pesanan QRIS ini telah Anda serahkan secara fisik (tunai/transfer langsung) kepada warung mitra sekitar kost.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setShowSetorModal(false)}
                className="btn btn-secondary"
                style={{ flex: 1, fontSize: '0.82rem' }}
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleExecuteSetorMitra}
                className="btn btn-primary"
                style={{ flex: 2, fontSize: '0.82rem', fontWeight: 700, background: '#22c55e', borderColor: '#22c55e' }}
              >
                Tandai Sudah Disetor ke Mitra
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
};

export default Keuangan;
