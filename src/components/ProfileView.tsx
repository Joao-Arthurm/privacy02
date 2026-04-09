'use client';

import { useState } from 'react';

/* ── SVG oficial do selo de verificado ── */
const VerifiedBadge = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 512 512" width={size} height={size} style={{ marginLeft: '2px', flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}>
    <path fill="#F4943E" d="M190.6 71.4C203 47.9 227.7 32 256 32s53 15.9 65.4 39.4c3.6 6.8 11.5 10.1 18.8 7.8c25.4-7.8 54.1-1.6 74.1 18.4s26.2 48.7 18.4 74.1c-2.3 7.3 1 15.2 7.8 18.8C464.1 203 480 227.7 480 256s-15.9 53-39.4 65.4c-6.8 3.6-10.1 11.5-7.8 18.8c7.8 25.4 1.6 54.1-18.4 74.1s-48.7 26.2-74.1 18.4c-7.3-2.3-15.2 1-18.8 7.8C309 464.1 284.3 480 256 480s-53-15.9-65.4-39.4c-3.6-6.8-11.5-10.1-18.8-7.8c-25.4 7.8-54.1 1.6-74.1-18.4s-26.2-48.7-18.4-74.1c2.3-7.3-1-15.2-7.8-18.8C47.9 309 32 284.3 32 256s15.9-53 39.4-65.4c6.8-3.6 10.1-11.5 7.8-18.8c-7.8-25.4-1.6-54.1 18.4-74.1s48.7-26.2 74.1-18.4c7.3 2.3 15.2-1 18.8-7.8zM256 0c-36.1 0-68 18.1-87.1 45.6c-33-6-68.3 3.8-93.9 29.4s-35.3 60.9-29.4 93.9C18.1 188 0 219.9 0 256s18.1 68 45.6 87.1c-6 33 3.8 68.3 29.4 93.9s60.9 35.3 93.9 29.4C188 493.9 219.9 512 256 512s68-18.1 87.1-45.6c33 6 68.3-3.8 93.9-29.4s35.3-60.9 29.4-93.9C493.9 324 512 292.1 512 256s-18.1-68-45.6-87.1c6-33-3.8-68.3-29.4-93.9s-60.9-35.3-93.9-29.4C324 18.1 292.1 0 256 0zM363.3 203.3c6.2-6.2 6.2-16.4 0-22.6s-16.4-6.2-22.6 0L224 297.4l-52.7-52.7c-6.2-6.2-16.4-6.2-22.6 0s-6.2 16.4 0 22.6l64 64c6.2 6.2 16.4 6.2 22.6 0l128-128z" />
  </svg>
);

interface ProfileViewProps {
  data: {
    profile: {
      name: string;
      username: string;
      bio: string;
      avatar: string;
      banner: string;
    };
    plans: Array<{
      title: string;
      price: number;
      discount: string;
    }>;
    checkoutConfig?: {
      requireLeadCapture: boolean;
      showReward: boolean;
    };
  }
}

export default function ProfileView({ data }: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState('posts');
  const [promoOpen, setPromoOpen] = useState(true);
  const [isBioExpanded, setIsBioExpanded] = useState(false);

  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [pixData, setPixData] = useState<any>(null);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);

  const [checkoutStep, setCheckoutStep] = useState<'lead' | 'pix'>('pix');
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');

  const { profile: p, plans, checkoutConfig } = data;
  const fmt = (v: any) => `R$ ${Number(v || 0).toFixed(2).replace('.', ',')}`;

  const handleCheckoutClick = (plan: any) => {
    setSelectedPlan(plan);
    setPixData({ qrCode: '', pixCode: 'Gerando...' });
    setIsPixModalOpen(true);
    
    if (checkoutConfig?.requireLeadCapture) {
      setCheckoutStep('lead');
    } else {
      setCheckoutStep('pix');
      processPix(plan, 'Cliente Exclusivo', 'cliente@vip.com');
    }
  };

  const processPix = async (plan: any, name: string, email: string) => {
    setShowQr(false);
    setCopied(false);
    try {
      const resp = await fetch('/api/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: plan.price,
          description: `VIP ${p.name} - ${plan.title}`,
          customer: { name: name || 'Apoiador VIP', email: email || 'vip@privacy.com', document: '12345678909', phone: '11999999999' }
        })
      });
      const data = await resp.json();
      if (data.success) setPixData(data);
      else { alert('Erro: ' + (data.error || 'Falha')); setIsPixModalOpen(false); }
    } catch (e) { alert('Erro ao conectar.'); setIsPixModalOpen(false); }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('pix');
    processPix(selectedPlan, leadName, leadEmail);
  };

  return (
    <>
      {/* ═══ NAVBAR ═══ */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-spacer" />
          <div className="navbar-logo">
            <img src="/assets/logo-black.svg" alt="privacy" />
          </div>
          <div className="navbar-actions">
            <button className="globe-btn" aria-label="Idioma">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" fill="none" viewBox="0 0 496 512">
                <path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm193.2 152h-82.5c-9-44.4-24.1-82.2-43.2-109.1 55 18.2 100.2 57.9 125.7 109.1zM336 256c0 22.9-1.6 44.2-4.3 64H164.3c-2.7-19.8-4.3-41.1-4.3-64s1.6-44.2 4.3-64h167.4c2.7 19.8 4.3 41.1 4.3 64zM248 40c26.9 0 61.4 44.1 78.1 120H169.9C186.6 84.1 221.1 40 248 40zm-67.5 10.9c-19 26.8-34.2 64.6-43.2 109.1H54.8c25.5-51.2 70.7-90.9 125.7-109.1zM32 256c0-22.3 3.4-43.8 9.7-64h90.5c-2.6 20.5-4.2 41.8-4.2 64s1.5 43.5 4.2 64H41.7c-6.3-20.2-9.7-41.7-9.7-64zm22.8 96h82.5c9 44.4 24.1 82.2 43.2 109.1-55-18.2-100.2-57.9-125.7-109.1zM248 472c-26.9 0-61.4-44.1-78.1-120h156.2c-16.7 75.9-51.2 120-78.1 120zm67.5-10.9c19-26.8 34.2-64.6 43.2-109.1h82.5c-25.5 51.2-70.7 90.9-125.7 109.1zM363.8 320c2.6-20.5 4.2-41.8 4.2-64s-1.5-43.5-4.2-64h90.5c6.3 20.2 9.7 41.7 9.7 64s-3.4 43.8-9.7 64h-90.5z" fill="#676767"/>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <div className="profile-card">
          <div className="banner">
            <img src={p.banner || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="} alt="Banner" className="banner-img" />
          </div>

          <div className="profile-header">
            <div className="avatar-wrapper">
              <img src={p.avatar || "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="} alt="Avatar" className="avatar-img" />
            </div>
            <div className="stats-row">
              <div className="stat-item">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                <span>534</span>
              </div>
              <div className="stat-item">
                <svg className="svg-inline--fa fa-media-play stat-icon" aria-hidden="true" focusable="false" data-prefix="fak" data-icon="media-play" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" style={{width: '17px'}}><path fill="currentColor" d="M576 182.9l0 256c0 20.2-16.3 36.6-36.6 36.6l-438.9 0c-20.2 0-36.6-16.3-36.6-36.6l0-256 512 0zm0-36.6l-111.3 0 99.8-99.8c7.1 6.6 11.5 16.1 11.5 26.6l0 73.1zm-285 0l109.7-109.7 122.1 0-109.7 109.7-122.1 0zm-51.8 0l-121.9 0 109.7-109.7 122.1 0-109.7 109.7-.1 0zM100.5 36.6l74.7 0-109.7 109.7-1.6 0 0-73.1c0-20.2 16.3-36.6 36.6-36.6zm512 109.7l0-73.1C612.6 32.8 579.8 0 539.4 0L100.5 0C60.2 0 27.4 32.8 27.4 73.1l0 73.1 0 18.3 0 18.3 0 256c0 40.3 32.8 73.1 73.1 73.1l438.9 0c40.3 0 73.1-32.8 73.1-73.1l0-256 0-18.3 0-18.3zM274.4 221.9c-5.6-3.3-12.7-3.3-18.4-.1s-9.3 9.3-9.3 15.9l0 182.9c0 6.5 3.5 12.6 9.3 15.9s12.7 3.2 18.4-.1l155.4-91.4c5.6-3.3 9-9.3 9-15.8s-3.4-12.5-9-15.8L274.4 221.9zM384.4 329.1l-101 59.4 0-118.9 101 59.4z"></path></svg>
                <span>85</span>
              </div>
              <div className="stat-item">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><path d="M12 15v2"/></svg>
                <span>30</span>
              </div>
              <div className="stat-item">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                <span>2.4K</span>
              </div>
            </div>
          </div>

          <div className="profile-info">
            <div className="profile-name-row">
              <h1 className="profile-name">{p.name}</h1>
              <VerifiedBadge />
            </div>
            <p className="profile-username">@{p.username}</p>

            <div className="profile-bio">
              <p className="bio-text" style={!isBioExpanded ? {
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical' as any,
                overflow: 'hidden'
              } : undefined}>
                {p.bio}
              </p>
            </div>
            {!isBioExpanded && <a onClick={() => setIsBioExpanded(true)} className="read-more">Ler mais</a>}
            {isBioExpanded && <a onClick={() => setIsBioExpanded(false)} className="read-more">Ler menos</a>}

            <div className="social-icons">
              <a className="social-icon" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              <a className="social-icon" aria-label="X"><i className="fab fa-x-twitter" /></a>
              <a className="social-icon" aria-label="TikTok"><i className="fab fa-tiktok" /></a>
            </div>

            <div className="subscriptions-section">
              <h2 className="subscriptions-title">Assinaturas</h2>
              {plans[0] && (
                <button className="sub-btn" onClick={() => handleCheckoutClick(plans[0])}>
                  <span className="sub-period">{plans[0].title}</span>
                  <span className="sub-price">{fmt(plans[0].price)}</span>
                </button>
              )}

              <div className="promotions-section">
                <div className="promotions-header" onClick={() => setPromoOpen(!promoOpen)}>
                  <span className="promotions-title">Promoções</span>
                  <svg className="chevron-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: promoOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.3s' }}>
                    <polyline points="18 15 12 9 6 15"/>
                  </svg>
                </div>
                <div style={{
                  maxHeight: promoOpen ? '300px' : '0', opacity: promoOpen ? 1 : 0,
                  overflow: 'hidden', transition: 'max-height 0.3s, opacity 0.3s',
                  display: 'flex', flexDirection: 'column', gap: '6px'
                }}>
                  {plans.slice(1).map((plan, idx) => (
                    <button key={idx} className="sub-btn" onClick={() => handleCheckoutClick(plan)}>
                      <span className="sub-period">{plan.title} <span className="sub-discount">{plan.discount}</span></span>
                      <span className="sub-price">{fmt(plan.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="content-tabs">
          <button className={`tab-btn ${activeTab === 'posts' ? 'tab-active' : ''}`} onClick={() => setActiveTab('posts')}>
            <svg className="icon-tab" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" style={{width: '0.75em', marginRight: '8px', fontSize: '16px'}}><path fill="currentColor" d="M64 464c-8.8 0-16-7.2-16-16L48 64c0-8.8 7.2-16 16-16l160 0 0 80c0 17.7 14.3 32 32 32l80 0 0 288c0 8.8-7.2 16-16 16L64 464zM64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-293.5c0-17-6.7-33.3-18.7-45.3L274.7 18.7C262.7 6.7 246.5 0 229.5 0L64 0zm56 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0zm0 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l80 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-80 0z"/></svg>
            <span>270 Postagens</span>
          </button>
          <button className={`tab-btn ${activeTab === 'media' ? 'tab-active' : ''}`} onClick={() => setActiveTab('media')}>
            <svg className="icon-tab" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" style={{width: '1.25em', marginRight: '8px', fontSize: '16px'}}><path fill="currentColor" d="M576 182.9l0 256c0 20.2-16.3 36.6-36.6 36.6l-438.9 0c-20.2 0-36.6-16.3-36.6-36.6l0-256 512 0zm0-36.6l-111.3 0 99.8-99.8c7.1 6.6 11.5 16.1 11.5 26.6l0 73.1zm-285 0l109.7-109.7 122.1 0-109.7 109.7-122.1 0zm-51.8 0l-121.9 0 109.7-109.7 122.1 0-109.7 109.7-.1 0zM100.5 36.6l74.7 0-109.7 109.7-1.6 0 0-73.1c0-20.2 16.3-36.6 36.6-36.6zm512 109.7l0-73.1C612.6 32.8 579.8 0 539.4 0L100.5 0C60.2 0 27.4 32.8 27.4 73.1l0 73.1 0 18.3 0 18.3 0 256c0 40.3 32.8 73.1 73.1 73.1l438.9 0c40.3 0 73.1-32.8 73.1-73.1l0-256 0-18.3 0-18.3zM274.4 221.9c-5.6-3.3-12.7-3.3-18.4-.1s-9.3 9.3-9.3 15.9l0 182.9c0 6.5 3.5 12.6 9.3 15.9s12.7 3.2 18.4-.1l155.4-91.4c5.6-3.3 9-9.3 9-15.8s-3.4-12.5-9-15.8L274.4 221.9zM384.4 329.1l-101 59.4 0-118.9 101 59.4z"/></svg>
            <span>619 Mídias</span>
          </button>
        </div>

        {activeTab === 'posts' && (
          <div className="tab-content">
              <div className="post-card">
                <div className="post-header">
                  <img src={p.avatar} alt="" className="post-avatar" />
                  <div className="post-author-info">
                    <div className="post-author-name">
                      <span>{p.name}</span>
                      <VerifiedBadge size={14} />
                    </div>
                    <span className="post-author-username">@{p.username}</span>
                  </div>
                  <button className="post-menu-btn" aria-label="Menu">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#999"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
                  </button>
                </div>
                <div className="post-locked-content">
                  <div className="locked-pattern"><div className="locked-circle lc-1" /><div className="locked-circle lc-2" /><div className="locked-circle lc-3" /></div>
                  <div className="lock-overlay">
                    <svg className="lock-icon" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#67748e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="11" width="16" height="11" rx="2.5"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      <rect x="11" y="15" width="2" height="3" rx="0.5" fill="#67748e" stroke="none"/>
                    </svg>
                  </div>
                </div>
                <div className="post-actions">
                  <div className="post-actions-left">
                    <button className="action-btn"><i className="far fa-heart" /></button>
                    <button className="action-btn"><i className="far fa-comment" /></button>
                    <button className="action-btn"><i className="far fa-circle-dollar" /></button>
                  </div>
                  <button className="action-btn"><i className="far fa-bookmark" /></button>
                </div>
              </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div className="tab-content">
            <div className="media-grid">
              {[1,2,3,4,5,6,7,8,9].map(i => (
                <div key={i} className="media-cell">
                  <div className="locked-pattern" />
                  <div className="lock-overlay"><svg className="lock-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#67748e"><rect x="4" y="11" width="16" height="11" rx="2.5"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {isPixModalOpen && (
        <div className="modal-overlay" onClick={() => setIsPixModalOpen(false)}>
          <div className="pix-modal-card fade-in slide-up" onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsPixModalOpen(false)} className="modal-close" aria-label="Fechar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            
            {checkoutStep === 'lead' ? (
              <div className="lead-capture-step fade-in">
                {checkoutConfig?.showReward ? (
                  <>
                    <div className="reward-badge">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '2px'}}><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg> 
                      PRÊMIO DESBLOQUEADO
                    </div>
                    <h3>Finalize sua assinatura agora e ganhe:</h3>
                    
                    <ul className="reward-list">
                      <li>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        <strong>1 Hora de Chamada de Vídeo</strong> Exclusiva
                      </li>
                      <li>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        <strong>R$ 500,00</strong> de saldo bônus no VIP
                      </li>
                    </ul>
                  </>
                ) : (
                  <h3 style={{marginBottom: '1rem'}}>Falta pouco para acessar o conteúdo VIP!</h3>
                )}

                <p className="lead-subtitle">
                  {checkoutConfig?.showReward ? 'Insira onde deseja receber seu conteúdo VIP:' : 'Insira seus dados para prosseguir com o pagamento PIX:'}
                </p>

                <form className="lead-form" onSubmit={handleLeadSubmit}>
                  <div className="input-group-lead">
                    <input 
                      type="text" 
                      placeholder="Seu nome" 
                      value={leadName} 
                      onChange={(e) => setLeadName(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="input-group-lead">
                    <input 
                      type="email" 
                      placeholder="Seu melhor e-mail" 
                      value={leadEmail} 
                      onChange={(e) => setLeadEmail(e.target.value)} 
                      required 
                    />
                  </div>
                  
                  <button type="submit" className="btn-lead-submit">
                    Garantir Bônus e Pagar PIX <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: '8px'}}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </button>
                  <p className="secure-note">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    Seus dados estão 100% seguros. Não compartilhamos suas informações.
                  </p>
                </form>
              </div>
            ) : (
              <div className="pix-payment-step fade-in">
                <div className="pix-modal-header">
                  <div className="pix-logo-bg">
                    <img src="/assets/logo-pix-520x520.png" alt="PIX" width="65" />
                  </div>
                  <h3>Pagamento Instantâneo</h3>
                  <p className="plan-badge" style={{marginBottom: checkoutConfig?.showReward && !checkoutConfig?.requireLeadCapture ? '1rem' : '0'}}>Plano {selectedPlan?.title}</p>
                  
                  {checkoutConfig?.showReward && !checkoutConfig?.requireLeadCapture && (
                    <div className="reward-badge" style={{margin: '0 auto', display: 'flex', justifyContent: 'center', width: 'fit-content'}}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '2px'}}><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
                      Ganhe +1H de Vídeo e R$ 500
                    </div>
                  )}
                </div>

                <div className="pix-amount-container">
                  <span className="amount-label">Valor a pagar</span>
                  <div className="pix-amount-value">{selectedPlan && fmt(selectedPlan.price)}</div>
                </div>

                <div className="pix-copy-section">
                  <div className="pix-code-box">
                    <div className="pix-code-label">Copia e Cola (Chave Pix)</div>
                    <div className="pix-code-content" style={{textAlign: pixData?.pixCode === 'Gerando...' ? 'center' : 'left'}}>
                      {pixData?.pixCode === 'Gerando...' ? (
                        <div className="generating-pix-loader">
                          <div className="pix-spinner-small" style={{margin: '0 auto', borderColor: '#cbd5e1', borderTopColor: '#32BCAD'}}></div>
                          <span style={{marginTop: '10px', display: 'block', color: '#64748b', fontSize: '11px', fontWeight: '700', letterSpacing: '0.05em'}}>COMUNICANDO COM O BANCO...</span>
                        </div>
                      ) : (
                        pixData?.pixCode
                      )}
                    </div>
                  </div>

                  <button 
                    disabled={pixData?.pixCode === 'Gerando...'}
                    className={`btn-copy-pix ${copied ? 'copied' : ''} ${pixData?.pixCode === 'Gerando...' ? 'generating' : ''}`}
                    onClick={() => {
                      if(pixData?.pixCode === 'Gerando...') return;
                      navigator.clipboard.writeText(pixData?.pixCode || '');
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    style={{ opacity: pixData?.pixCode === 'Gerando...' ? 0.6 : 1 }}
                  >
                    {copied ? (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-2"><polyline points="20 6 9 17 4 12"/></svg>
                        Copiado com Sucesso!
                      </>
                    ) : (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                        Copiar Código PIX
                      </>
                    )}
                  </button>
                </div>

                <div className="pix-secondary-actions">
                  {!showQr ? (
                    <button className="btn-show-qr" onClick={() => setShowQr(true)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="me-1"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><line x1="7" y1="7" x2="7.01" y2="7"/><line x1="17" y1="7" x2="17.01" y2="7"/><line x1="17" y1="17" x2="17.01" y2="17"/><line x1="7" y1="17" x2="7.01" y2="17"/></svg>
                      Gerar QR CODE
                    </button>
                  ) : (
                    <div className="qr-expanded-area fade-in">
                      <div className="pix-qr-wrapper">
                        {pixData && pixData.pixCode !== 'Gerando...' ? (
                          <img src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(pixData.pixCode)}`} alt="QR Code" />
                        ) : <div className="pix-spinner" />}
                      </div>
                      <button className="btn-hide-qr" onClick={() => setShowQr(false)}>Ocultar QR Code</button>
                    </div>
                  )}
                </div>

                <div className="pix-footer-info">
                  <div className="pix-spinner-small"></div>
                  <span>Aguardando confirmação do pagamento...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
