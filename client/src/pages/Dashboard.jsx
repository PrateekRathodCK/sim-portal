import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore.js';
import { useApplicationStore } from '../context/applicationStore.js';
import { useCompanyStore } from '../context/companyStore.js';
import { FiBriefcase, FiMapPin, FiUsers, FiChevronRight, FiZap } from 'react-icons/fi';
import Header from '../components/Header.jsx';

const STAGE_COLORS = {
  Applied: { bg: '#EBF5FF', text: '#1D6FA4', bar: '#60B0F4' },
  OA: { bg: '#F0EEFF', text: '#5340C0', bar: '#9E8FF0' },
  Technical: { bg: '#FFF8E6', text: '#9A6200', bar: '#F0C040' },
  Offer: { bg: '#EAFAF3', text: '#1A7A4A', bar: '#4CC98A' },
};

const URGENCY = {
  Urgent: { bg: '#FFF8E6', text: '#9A6200' },
  Soon: { bg: '#EBF5FF', text: '#1D6FA4' },
  OK: { bg: '#EAFAF3', text: '#1A7A4A' },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { stats: appStats, fetchStats: fetchAppStats } = useApplicationStore();
  const { stats: companyStats, fetchStats: fetchCompanyStats } = useCompanyStore();

  const [selectedCompany, setSelectedCompany] = useState('Amazon');
  const [daysLeft, setDaysLeft] = useState(14);
  const [companies, setCompanies] = useState(['Amazon', 'Microsoft', 'Flipkart', 'Google', 'Infosys']);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchAppStats();
      fetchCompanyStats();
    }
  }, [user, navigate]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = user?.name?.split(' ')[0] || 'there';

  const pipeline = [
    { label: 'Applied', count: appStats?.applied ?? 5 },
    { label: 'OA', count: appStats?.oa ?? 4 },
    { label: 'Technical', count: appStats?.technical ?? 2 },
    { label: 'Offer', count: appStats?.offers ?? 1 },
  ];

  const deadlines = [
    { company: 'Amazon', role: 'OA', due: 'Due in 2 days', urgency: 'Urgent' },
    { company: 'Microsoft', role: 'Interview', due: 'Jun 22', urgency: 'Soon' },
    { company: 'Infosys', role: 'Applied', due: 'Jun 28', urgency: 'OK' },
  ];

  const handleGeneratePlan = () => {
    navigate(`/coach?company=${encodeURIComponent(selectedCompany)}&days=${daysLeft}`);
  };

  // Responsive styles
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const isTablet = typeof window !== 'undefined' && window.innerWidth >= 768 && window.innerWidth < 1024;

  const FONT = {
    title: isMobile ? '20px' : isTablet ? '22px' : '24px',
    statLabel: isMobile ? '12px' : '13px',
    statValue: isMobile ? '24px' : isTablet ? '26px' : '30px',
    statSub: isMobile ? '11px' : '12px',
    sectionHeader: isMobile ? '14px' : '15px',
    sectionSub: isMobile ? '13px' : '14px',
    cardPad: isMobile ? '18px' : '20px',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0B0B0F',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#FFFFFF',
      }}
    >
      <Header />

      {/* Main */}

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: isMobile ? '16px 12px' : '28px 24px' }}>

        {/* Greeting */}
        <div style={{ marginBottom: isMobile ? '16px' : '24px' }}>
          <h1 style={{ fontSize: FONT.title, fontWeight: 600, color: '#FFFFFF' }}>
          {getGreeting()}, {firstName}
          </h1>
          <p style={{ fontSize: isMobile ? '16px' : '17px', color: '#9CA3AF', marginTop: '4px' }}>
            Placement season is active — 3 deadlines this week.
          </p>
        </div>

        {/* Stats Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
            gap: isMobile ? '8px' : '12px',
            marginBottom: isMobile ? '16px' : '20px',
          }}
        >
          {[
            {
              label: 'Applications',
              value: appStats?.total ?? 12,
              sub: '↑ 3 this week',
              color: '#4F46E5',
            },
            {
              label: 'Offers',
              value: appStats?.offers ?? 1,
              sub: 'Flipkart · SDE 1',
              color: '#059669',
            },
            {
              label: 'Rejections',
              value: appStats?.rejected ?? 4,
              sub: '8 still active',
              color: '#DC2626',
            },
            {
              label: 'Companies tracked',
              value: companyStats?.totalCompanies ?? 15,
              sub: 'in your batch',
              color: '#7C3AED',
            },
          ].map(stat => (
            <div
              key={stat.label}
              style={{
                background: '#171717',
                borderRadius: isMobile ? '8px' : '12px',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: isMobile ? '12px' : '16px',
              }}
            >
              <p
                style={{
                  fontSize: isMobile ? '10px' : '12px',
                  color: '#9CA3AF',
                  marginBottom: '4px',
                }}
              >
                {stat.label}
              </p>
              <p
                style={{
                  fontSize: isMobile ? '20px' : isTablet ? '22px' : '26px',
                  fontWeight: 700,
                  color: stat.color,
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </p>
              <p
                style={{
                  fontSize: isMobile ? '9px' : '11px',
                  color: '#9CA3AF',
                  marginTop: '4px',
                }}
              >
                {stat.sub}
              </p>
            </div>
          ))}
        </div>


        {/* Pipeline + Deadlines */}
        <div style={{ display: isMobile ? 'grid' : 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.4fr 1fr', gap: isMobile ? '12px' : '14px', marginBottom: isMobile ? '16px' : '20px' }}>

          {/* Pipeline */}
          <div
            style={{
              background: '#171717',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: isMobile ? '8px' : '12px',
              padding: isMobile ? '14px' : '18px',
            }}
          >
            <p
              style={{
                fontSize: isMobile ? '12px' : '13px',
                fontWeight: 500,
                color: '#9CA3AF',
                marginBottom: isMobile ? '12px' : '16px',
              }}
            >
              Application pipeline
            </p>

            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              {pipeline.map((stage, i) => (
                <React.Fragment key={stage.label}>
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <p style={{ fontSize: isMobile ? '18px' : '22px', fontWeight: 700, color: STAGE_COLORS[stage.label].text }}>
                      {stage.count}
                    </p>
                    <div style={{
                      height: isMobile ? '4px' : '5px',
                      borderRadius: '3px',
                      background: STAGE_COLORS[stage.label].bar,
                      margin: '6px auto 6px',
                      width: `${Math.max(20, (stage.count / 6) * 100)}%`,
                    }} />
                    <p style={{ fontSize: isMobile ? '9px' : '11px', color: '#9CA3AF' }}>{stage.label}</p>
                  </div>
                  {i < pipeline.length - 1 && (
                    <div style={{ color: '#D1D5DB', paddingTop: '10px' }}>
                      <FiChevronRight size={14} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Deadlines */}
          <div
            style={{
              background: '#171717',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: isMobile ? '8px' : '12px',
              padding: isMobile ? '14px' : '18px',
            }}
          >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: isMobile ? '10px' : '12px' }}>
              <p style={{ fontSize: isMobile ? '12px' : '13px', fontWeight: 500, color: '#9CA3AF' }}>Upcoming deadlines</p>
              <button
                onClick={() => navigate('/applications')}
                style={{
                  fontSize: isMobile ? '11px' : '12px',
                  color: '#A5B4FC',
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.08)',
                  cursor: 'pointer',
                  fontWeight: 500,
                  padding: isMobile ? '6px 10px' : '6px 12px',
                  borderRadius: '10px',
                }}
              >
                See all
              </button>
            </div>

            {deadlines.map((d, i) => (
              <div key={d.company} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: isMobile ? '6px 0' : '8px 0',
                borderBottom: i < deadlines.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}>
                <div>
                  <p style={{ fontSize: isMobile ? '12px' : '13px', fontWeight: 500, color: '#FFFFFF' }}>{d.company}</p>

                  <p style={{ fontSize: isMobile ? '10px' : '11px', color: '#9CA3AF', marginTop: '2px' }}>{d.role} · {d.due}</p>
                </div>
                <span style={{
                  fontSize: isMobile ? '9px' : '11px',
                  padding: isMobile ? '2px 8px' : '3px 10px',
                  borderRadius: '20px',
                  background: URGENCY[d.urgency].bg,
                  color: URGENCY[d.urgency].text,
                  fontWeight: 500,
                  border: '1px solid rgba(255,255,255,0.08)',
                }}>
                  {d.urgency}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Coach Card */}
        <div
          style={{
            background: '#171717',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: isMobile ? '8px' : '12px',
            padding: isMobile ? '16px' : '20px',
            marginBottom: isMobile ? '16px' : '20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '6px' : '8px', marginBottom: '6px' }}>
            <FiZap size={isMobile ? 14 : 16} color="#4F46E5" />
            <p style={{ fontSize: isMobile ? '12px' : '13px', fontWeight: 500, color: '#9CA3AF' }}>AI Placement Coach</p>
          </div>
          <p style={{ fontSize: isMobile ? '12px' : '13px', color: '#9CA3AF', marginBottom: isMobile ? '12px' : '14px', lineHeight: '1.6' }}>
            Pick a company and how many days you have — get a week-by-week prep plan covering DSA, OS, DBMS, and company-specific rounds.
          </p>
          <div style={{ display: 'flex', gap: isMobile ? '8px' : '10px', alignItems: 'center', flexDirection: isMobile ? 'column' : 'row' }}>
            <select
              value={selectedCompany}
              onChange={e => setSelectedCompany(e.target.value)}
              style={{
                flex: isMobile ? '1' : '1',
                width: isMobile ? '100%' : 'auto',
                height: isMobile ? '36px' : '38px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: isMobile ? '0 10px' : '0 12px',
                fontSize: isMobile ? '12px' : '13px',
                color: '#FFFFFF',
                background: 'rgba(255,255,255,0.04)',
                cursor: 'pointer',
              }}
            >
              {companies.map(c => <option key={c}>{c}</option>)}
            </select>
            <input
              type="number"
              value={daysLeft}
              min={1}
              max={90}
              onChange={e => {
                const v = e.target.value;
                // allow clearing the input without jumping to 0
                if (v === '') return setDaysLeft('');
                setDaysLeft(Number(v));
              }}
              placeholder="Days left"
              style={{
                width: isMobile ? '100%' : '100px',
                height: isMobile ? '36px' : '38px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: isMobile ? '0 10px' : '0 12px',
                fontSize: isMobile ? '12px' : '13px',
                color: '#FFFFFF',
                background: 'rgba(255,255,255,0.04)',
              }}
            />
            <button
              onClick={handleGeneratePlan}
              style={{
                height: isMobile ? '36px' : '38px',
                padding: isMobile ? '0 16px' : '0 20px',
                borderRadius: '8px',
                border: 'none',
                background: '#4F46E5',
                color: '#fff',
                fontSize: isMobile ? '12px' : '13px',
                fontWeight: 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                width: isMobile ? '100%' : 'auto',
              }}
            >
              Generate plan →
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <p style={{ fontSize: isMobile ? '12px' : '13px', fontWeight: 500, color: '#9CA3AF', marginBottom: isMobile ? '8px' : '10px' }}>Quick actions</p>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: isMobile ? '10px' : '12px' }}>
          {[
            {
              icon: <FiBriefcase size={20} color="#A5B4FC" />,
              title: 'Track applications',
              desc: 'Update status, add interview notes, log new companies.',
              path: '/applications',
            },
            {
              icon: <FiMapPin size={20} color="#4F46E5" />,
              title: 'Browse companies',
              desc: 'OA patterns, eligibility, real interview questions.',
              path: '/companies',
            },
            {
              icon: <FiUsers size={20} color="#4F46E5" />,
              title: 'Batch insights',
              desc: 'See which companies your batchmates are targeting.',
              path: '/companies',
            },
          ].map(action => (
            <button
              key={action.title}
              onClick={() => navigate(action.path)}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: isMobile ? '8px' : '12px',
                padding: isMobile ? '14px' : '16px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'border-color 0.15s, background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#C7D2FE'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#E8EAF0'}
            >
              <div style={{ marginBottom: isMobile ? '8px' : '10px' }}>{action.icon}</div>
              <p style={{ fontSize: isMobile ? '12px' : '13px', fontWeight: 600, color: '#FFFFFF', marginBottom: '4px' }}>{action.title}</p>
              <p style={{ fontSize: isMobile ? '11px' : '12px', color: '#9CA3AF', lineHeight: '1.5' }}>{action.desc}</p>
            </button>
          ))}
        </div>

      </main>
    </div>
  );
}