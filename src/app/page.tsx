"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getZodiacFromDate, type ZodiacSign } from "@/lib/zodiac";
import { getHoroscope } from "@/lib/horoscope";
import { drawTarot } from "@/lib/tarot";
import { TAROT_SPREADS } from "@/lib/advanced-tarot";
import { SUPPORTED_LANGUAGES, type SupportedLang } from "@/lib/i18n";
import type { BirthData, HoroscopeUnit, TarotSession } from "@/lib/types";
import TarotCardComponent from "@/components/TarotCard";

type Horizon = "daily" | "monthly" | "yearly";

export default function HomePage() {
  const [dob, setDob] = useState<string>("");
  const [zodiac, setZodiac] = useState<string | null>(null);
  const [horizon, setHorizon] = useState<Horizon>("daily");
  const [fortune, setFortune] = useState<string>("");
  const [tarot, setTarot] = useState<ReturnType<typeof drawTarot> | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Advanced features state
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [birthData, setBirthData] = useState<Partial<BirthData>>({});
  const [detailedHoroscope, setDetailedHoroscope] = useState<HoroscopeUnit | null>(null);
  const [advancedTarot, setAdvancedTarot] = useState<TarotSession | null>(null);
  const [selectedSpread, setSelectedSpread] = useState<string>("3-card");
  const [tarotQuestion, setTarotQuestion] = useState<string>("");
  const [detailedHoroscopeScope, setDetailedHoroscopeScope] = useState<'daily'|'weekly'|'monthly'|'yearly'>('weekly');
  const [lang, setLang] = useState<SupportedLang>('en');
  
  // Separate loading states for each feature
  const [horoscopeLoading, setHoroscopeLoading] = useState(false);
  const [tarotLoading, setTarotLoading] = useState(false);
  const userIdRef = useRef<string>('user-' + Date.now());
  
  const validDob = useMemo(() => /^\d{4}-\d{2}-\d{2}$/.test(dob), [dob]);

  async function handleAnalyze() {
    if (!validDob) return;
    setLoading(true);
    try {
      const sign = getZodiacFromDate(new Date(dob));
      setZodiac(sign);
      const h = await getHoroscope(sign as ZodiacSign, horizon);
      setFortune(h);
    } catch (error) {
      console.error("Error getting horoscope:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleTarot() {
    setTarot(drawTarot({ spread: "three" }));
  }

  async function handleDetailedHoroscope() {
    if (!validDob) return;
    setHoroscopeLoading(true);
    try {
      // Calculate zodiac sign from DOB if not already set
      const currentZodiac = zodiac || getZodiacFromDate(new Date(dob));
      
      const startDate = new Date().toISOString().split('T')[0];
      const response = await fetch('/api/horoscope/detailed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sign: currentZodiac,
          scope: detailedHoroscopeScope,
          startDate,
          lang
        })
      });
      const data = await response.json();
      if (data.success) {
        setDetailedHoroscope(data.horoscope);
        // Also set the zodiac state if it wasn't already set
        if (!zodiac) {
          setZodiac(currentZodiac);
        }
      }
    } catch (error) {
      console.error("Error getting detailed horoscope:", error);
    } finally {
      setHoroscopeLoading(false);
    }
  }

  async function handleAdvancedTarot() {
    setTarotLoading(true);
    try {
      const response = await fetch('/api/tarot/advanced', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          spreadName: selectedSpread,
          userId: userIdRef.current,
          question: tarotQuestion,
          lang
        })
      });
      const data = await response.json();
      if (data.success) {
        setAdvancedTarot(data.session);
      }
    } catch (error) {
      console.error("Error getting advanced tarot:", error);
    } finally {
      setTarotLoading(false);
    }
  }

  // Auto-refresh current readings when language changes
  useEffect(() => {
    const shouldRefreshHoroscope = !!detailedHoroscope && validDob && !horoscopeLoading;
    if (shouldRefreshHoroscope) {
      // Refresh horoscope in selected language
      handleDetailedHoroscope();
    }

    const shouldRefreshTarot = !!advancedTarot && !tarotLoading;
    if (shouldRefreshTarot) {
      // Refresh tarot reading text in selected language (cards remain same via stable userId)
      handleAdvancedTarot();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const mysticalStyles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#0B1426',
      color: '#D4AF37',
      backgroundImage: `
        radial-gradient(2px 2px at 20px 30px, #D4AF37, transparent),
        radial-gradient(2px 2px at 40px 70px, #D4AF37, transparent),
        radial-gradient(1px 1px at 90px 40px, #D4AF37, transparent),
        radial-gradient(1px 1px at 130px 80px, #D4AF37, transparent),
        radial-gradient(2px 2px at 160px 30px, #D4AF37, transparent),
        radial-gradient(1px 1px at 200px 60px, #D4AF37, transparent),
        radial-gradient(2px 2px at 250px 20px, #D4AF37, transparent),
        radial-gradient(1px 1px at 300px 50px, #D4AF37, transparent),
        radial-gradient(2px 2px at 350px 80px, #D4AF37, transparent),
        radial-gradient(1px 1px at 400px 30px, #D4AF37, transparent),
        linear-gradient(45deg, transparent 30%, rgba(212, 175, 55, 0.02) 50%, transparent 70%)
      `,
      backgroundSize: '500px 500px, 500px 500px, 500px 500px, 500px 500px, 500px 500px, 500px 500px, 500px 500px, 500px 500px, 500px 500px, 500px 500px, 100px 100px',
      backgroundAttachment: 'fixed'
    },
    card: {
      borderRadius: '0.5rem',
      background: 'linear-gradient(135deg, rgba(11, 20, 38, 0.9) 0%, rgba(11, 20, 38, 0.7) 100%)',
      backdropFilter: 'blur(4px)',
      border: '1px solid rgba(212, 175, 55, 0.2)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(212, 175, 55, 0.1), 0 0 20px rgba(212, 175, 55, 0.1)',
      padding: '2rem'
    },
    input: {
      width: '100%',
      borderRadius: '0.5rem',
      padding: '1rem',
      backgroundColor: 'rgba(11, 20, 38, 0.5)',
      border: '1px solid rgba(212, 175, 55, 0.3)',
      color: '#D4AF37',
      outline: 'none'
    },
    button: {
      backgroundColor: 'rgba(212, 175, 55, 0.2)',
      border: '1px solid rgba(212, 175, 55, 0.4)',
      borderRadius: '0.5rem',
      padding: '1rem 1.5rem',
      color: '#D4AF37',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    buttonHover: {
      backgroundColor: 'rgba(212, 175, 55, 0.3)',
      border: '1px solid rgba(212, 175, 55, 0.6)'
    }
  };

  return (
    <div style={mysticalStyles.container}>
      {/* Decorative Header with Celestial Elements */}
      <header style={{ position: 'relative', textAlign: 'center', padding: '4rem 1rem' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Central Sunburst */}
          <div style={{
            width: '8rem',
            height: '8rem',
            border: '2px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              width: '6rem',
              height: '6rem',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '4rem',
                height: '4rem',
                backgroundColor: 'rgba(212, 175, 55, 0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '2rem',
                  height: '2rem',
                  backgroundColor: 'rgba(212, 175, 55, 0.4)',
                  borderRadius: '50%'
                }}></div>
              </div>
            </div>
          </div>
          {/* Radiating lines */}
          <div style={{ position: 'absolute', inset: 0 }}>
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: '1px',
                  height: '4rem',
                  backgroundColor: 'rgba(212, 175, 55, 0.2)',
                  transformOrigin: 'bottom',
                  transform: `rotate(${i * 45}deg) translateY(-50px)`,
                  left: '50%',
                  top: '50%'
                }}
              />
            ))}
          </div>
        </div>
        
        <div style={{ position: 'relative', zIndex: 10 }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: '#D4AF37',
            marginBottom: '1rem',
            letterSpacing: '0.05em',
            fontFamily: 'var(--font-playfair), serif'
          }}>
            TAROT & ASTROLOGY
          </h1>
          <div style={{
            width: '8rem',
            height: '1px',
            backgroundColor: '#D4AF37',
            margin: '0 auto 1rem'
          }}></div>
          <p style={{
            color: '#F4E4BC',
            fontSize: '1.125rem',
            maxWidth: '32rem',
            margin: '0 auto',
            lineHeight: '1.75',
            fontFamily: 'var(--font-inter), sans-serif'
          }}>
            Discover your cosmic destiny through the ancient wisdom of the stars and the mystical guidance of tarot
          </p>
        </div>
      </header>

      <main style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem 4rem' }}>
        {/* Input Section */}
        <section style={{ ...mysticalStyles.card, marginBottom: '3rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontFamily: 'var(--font-playfair), serif',
              color: '#D4AF37',
              marginBottom: '0.5rem'
            }}>
              ENTER YOUR COSMIC DATA
            </h2>
            <div style={{
              width: '4rem',
              height: '1px',
              backgroundColor: '#D4AF37',
              margin: '0 auto'
            }}></div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-inter), sans-serif',
                color: '#F4E4BC',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.75rem'
              }}>
                Date of Birth
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                style={mysticalStyles.input}
              />
              <p style={{
                fontSize: '0.75rem',
                color: 'rgba(212, 175, 55, 0.7)',
                fontFamily: 'var(--font-inter), sans-serif',
                marginTop: '0.5rem'
              }}>
                We use DOB to compute your Sun sign
              </p>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-inter), sans-serif',
                color: '#F4E4BC',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.75rem'
              }}>
                Timeframe
              </label>
              <select
                value={horizon}
                onChange={(e) => setHorizon(e.target.value as Horizon)}
                style={mysticalStyles.input}
              >
                <option value="daily">Daily</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-inter), sans-serif',
                color: '#F4E4BC',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.75rem'
              }}>
                Language
              </label>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as SupportedLang)}
                style={mysticalStyles.input}
              >
                {SUPPORTED_LANGUAGES.map(l => (
                  <option key={l.code} value={l.code}>{l.name}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'end', gap: '1rem' }}>
              <button
                disabled={!validDob || loading}
                onClick={handleAnalyze}
                style={{
                  ...mysticalStyles.button,
                  flex: 1,
                  opacity: (!validDob || loading) ? 0.4 : 1
                }}
              >
                {loading ? "CONSULTING STARS..." : "GET HOROSCOPE"}
              </button>
              <button
                onClick={handleTarot}
                style={mysticalStyles.button}
              >
                DRAW TAROT
              </button>
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                style={{
                  ...mysticalStyles.button,
                  backgroundColor: 'rgba(212, 175, 55, 0.1)',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  fontSize: '0.875rem'
                }}
              >
                {showAdvanced ? "HIDE ADVANCED" : "SHOW ADVANCED FEATURES"}
              </button>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Zodiac Card */}
          <div style={mysticalStyles.card}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{
                width: '4rem',
                height: '4rem',
                border: '2px solid rgba(212, 175, 55, 0.4)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem'
              }}>
                <div style={{
                  width: '2rem',
                  height: '2rem',
                  border: '1px solid rgba(212, 175, 55, 0.6)',
                  borderRadius: '50%'
                }}></div>
              </div>
              <h2 style={{
                fontSize: '1.5rem',
                fontFamily: 'var(--font-playfair), serif',
                color: '#D4AF37',
                marginBottom: '0.5rem'
              }}>
                ZODIAC INSIGHTS
              </h2>
              <div style={{
                width: '3rem',
                height: '1px',
                backgroundColor: '#D4AF37',
                margin: '0 auto'
              }}></div>
            </div>
            
            <div>
              <div style={{ textAlign: 'center' }}>
                <p style={{
                  color: '#F4E4BC',
                  fontSize: '1.125rem',
                  fontFamily: 'var(--font-inter), sans-serif'
                }}>
                  {zodiac ? (
                    <span style={{ fontFamily: 'var(--font-playfair), serif', color: '#D4AF37', fontSize: '1.25rem' }}>
                      {zodiac}
                    </span>
                  ) : (
                    "Enter your date of birth to reveal your sign"
                  )}
                </p>
              </div>
              
              {fortune && (
                <div style={{ paddingTop: '1.5rem', borderTop: '1px solid rgba(212, 175, 55, 0.2)' }}>
                  <h3 style={{
                    fontFamily: 'var(--font-playfair), serif',
                    color: '#D4AF37',
                    fontSize: '1.125rem',
                    marginBottom: '0.75rem',
                    textTransform: 'capitalize'
                  }}>
                    {horizon} Horoscope
                  </h3>
                  <p style={{
                    color: '#F4E4BC',
                    fontFamily: 'var(--font-inter), sans-serif',
                    lineHeight: '1.75'
                  }}>
                    {fortune}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Tarot Card */}
          <div style={mysticalStyles.card}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{
                width: '4rem',
                height: '4rem',
                border: '2px solid rgba(212, 175, 55, 0.4)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem'
              }}>
                <div style={{
                  width: '2rem',
                  height: '2rem',
                  border: '1px solid rgba(212, 175, 55, 0.6)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    width: '1rem',
                    height: '1rem',
                    backgroundColor: 'rgba(212, 175, 55, 0.4)',
                    borderRadius: '50%'
                  }}></div>
                </div>
              </div>
              <h2 style={{
                fontSize: '1.5rem',
                fontFamily: 'var(--font-playfair), serif',
                color: '#D4AF37',
                marginBottom: '0.5rem'
              }}>
                TAROT READING
              </h2>
              <div style={{
                width: '3rem',
                height: '1px',
                backgroundColor: '#D4AF37',
                margin: '0 auto'
              }}></div>
            </div>
            
            <div>
              {!tarot ? (
                <p style={{
                  color: '#F4E4BC',
                  textAlign: 'center',
                  fontFamily: 'var(--font-inter), sans-serif'
                }}>
                  Click "Draw Tarot" for a three-card spread
                </p>
              ) : (
                <div>
                  <p style={{
                    color: '#F4E4BC',
                    fontFamily: 'var(--font-inter), sans-serif',
                    textAlign: 'center',
                    fontStyle: 'italic',
                    marginBottom: '1.5rem'
                  }}>
                    {tarot.summary}
                  </p>
                  
                  <div>
                    {tarot.cards.map((card, index) => (
                      <div key={card.id} style={{
                        borderLeft: '2px solid rgba(212, 175, 55, 0.3)',
                        paddingLeft: '1rem',
                        marginBottom: '1rem'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          marginBottom: '0.25rem'
                        }}>
                          <span style={{
                            color: '#D4AF37',
                            fontFamily: 'var(--font-playfair), serif',
                            fontWeight: 'bold'
                          }}>
                            {index === 0 ? "PAST" : index === 1 ? "PRESENT" : "FUTURE"}
                          </span>
                          <span style={{ color: '#F4E4BC', fontFamily: 'var(--font-inter), sans-serif' }}>•</span>
                          <span style={{
                            color: '#D4AF37',
                            fontFamily: 'var(--font-inter), sans-serif',
                            fontWeight: '500'
                          }}>
                            {card.name}
                          </span>
                          {card.reversed && (
                            <span style={{
                              color: 'rgba(212, 175, 55, 0.7)',
                              fontSize: '0.75rem',
                              fontFamily: 'var(--font-inter), sans-serif'
                            }}>
                              (reversed)
                            </span>
                          )}
                        </div>
                        <p style={{
                          color: '#F4E4BC',
                          fontFamily: 'var(--font-inter), sans-serif',
                          fontSize: '0.875rem',
                          lineHeight: '1.75'
                        }}>
                          {card.meaning}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Advanced Features Section */}
        {showAdvanced && (
          <section style={{ marginTop: '3rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontFamily: 'var(--font-playfair), serif',
                color: '#D4AF37',
                marginBottom: '0.5rem'
              }}>
                ADVANCED COSMIC INSIGHTS
              </h2>
              <div style={{
                width: '8rem',
                height: '1px',
                backgroundColor: '#D4AF37',
                margin: '0 auto'
              }}></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
              {/* Detailed Horoscope */}
              <div style={mysticalStyles.card}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontFamily: 'var(--font-playfair), serif',
                  color: '#D4AF37',
                  marginBottom: '1rem',
                  textAlign: 'center'
                }}>
                  DETAILED HOROSCOPE
                </h3>
                
                {zodiac && (
                  <div style={{
                    textAlign: 'center',
                    marginBottom: '1rem',
                    padding: '0.5rem',
                    background: 'rgba(212, 175, 55, 0.1)',
                    borderRadius: '0.5rem',
                    border: '1px solid rgba(212, 175, 55, 0.3)'
                  }}>
                    <span style={{ color: '#F4E4BC', fontSize: '0.875rem' }}>Reading for: </span>
                    <span style={{ color: '#D4AF37', fontWeight: 'bold', fontFamily: 'var(--font-playfair), serif' }}>{zodiac}</span>
                  </div>
                )}
                
                {!validDob && (
                  <div style={{
                    textAlign: 'center',
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    background: 'rgba(212, 175, 55, 0.1)',
                    borderRadius: '0.5rem',
                    border: '1px solid rgba(212, 175, 55, 0.3)'
                  }}>
                    <p style={{ color: '#F4E4BC', fontSize: '0.875rem', margin: 0 }}>
                      Please enter your date of birth above to enable detailed horoscope
                    </p>
                  </div>
                )}

                {/* Time Selection */}
                {validDob && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontFamily: 'var(--font-inter), sans-serif',
                      color: '#F4E4BC',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '0.75rem',
                      textAlign: 'center'
                    }}>
                      Select Time Period
                    </label>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, 1fr)',
                      gap: '0.5rem'
                    }}>
                      {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((scope) => (
                        <button
                          key={scope}
                          onClick={() => setDetailedHoroscopeScope(scope)}
                          style={{
                            padding: '0.75rem 0.5rem',
                            borderRadius: '0.5rem',
                            border: detailedHoroscopeScope === scope 
                              ? '2px solid #D4AF37' 
                              : '1px solid rgba(212, 175, 55, 0.3)',
                            background: detailedHoroscopeScope === scope 
                              ? 'rgba(212, 175, 55, 0.2)' 
                              : 'rgba(11, 20, 38, 0.5)',
                            color: detailedHoroscopeScope === scope ? '#D4AF37' : '#F4E4BC',
                            fontSize: '0.75rem',
                            fontWeight: detailedHoroscopeScope === scope ? 'bold' : 'normal',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          {scope}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                <button
                  onClick={handleDetailedHoroscope}
                  disabled={!validDob || horoscopeLoading}
                  style={{
                    ...mysticalStyles.button,
                    width: '100%',
                    marginBottom: '1rem',
                    opacity: (!validDob || horoscopeLoading) ? 0.4 : 1,
                    cursor: (!validDob || horoscopeLoading) ? 'not-allowed' : 'pointer'
                  }}
                >
                  {horoscopeLoading ? "GENERATING..." : "GET DETAILED READING"}
                </button>

                {detailedHoroscope && (
                  <div>
                    {/* Scores Overview */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', color: '#D4AF37', fontWeight: 'bold' }}>
                          {detailedHoroscope.scores.love}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#F4E4BC' }}>Love</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', color: '#D4AF37', fontWeight: 'bold' }}>
                          {detailedHoroscope.scores.career}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#F4E4BC' }}>Career</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', color: '#D4AF37', fontWeight: 'bold' }}>
                          {detailedHoroscope.scores.wealth}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#F4E4BC' }}>Wealth</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', color: '#D4AF37', fontWeight: 'bold' }}>
                          {detailedHoroscope.scores.health}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#F4E4BC' }}>Health</div>
                      </div>
                    </div>

                    {/* Overall Summary */}
                    {detailedHoroscope.summary && (
                      <div style={{
                        background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)',
                        borderRadius: '0.75rem',
                        padding: '1.5rem',
                        marginBottom: '2rem',
                        border: '1px solid rgba(212, 175, 55, 0.3)',
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)'
                      }}>
                        <h3 style={{
                          color: '#D4AF37',
                          fontSize: '1.125rem',
                          marginBottom: '1rem',
                          textAlign: 'center',
                          fontFamily: 'var(--font-playfair), serif',
                          borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
                          paddingBottom: '0.5rem'
                        }}>
                          🌟 OVERALL SUMMARY
                        </h3>
                        <div style={{
                          color: '#F4E4BC',
                          fontSize: '0.875rem',
                          lineHeight: '1.6',
                          whiteSpace: 'pre-line'
                        }}>
                          {detailedHoroscope.summary}
                        </div>
                      </div>
                    )}

                    {/* Suggestions */}
                    {detailedHoroscope.suggestions && detailedHoroscope.suggestions.length > 0 && (
                      <div style={{
                        background: 'linear-gradient(135deg, rgba(11, 20, 38, 0.8) 0%, rgba(11, 20, 38, 0.6) 100%)',
                        borderRadius: '0.75rem',
                        padding: '1.5rem',
                        marginBottom: '2rem',
                        border: '1px solid rgba(212, 175, 55, 0.2)',
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)'
                      }}>
                        <h3 style={{
                          color: '#D4AF37',
                          fontSize: '1.125rem',
                          marginBottom: '1rem',
                          textAlign: 'center',
                          fontFamily: 'var(--font-playfair), serif',
                          borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
                          paddingBottom: '0.5rem'
                        }}>
                          💡 SUGGESTIONS
                        </h3>
                        <ul style={{
                          color: '#F4E4BC',
                          fontSize: '0.875rem',
                          lineHeight: '1.6',
                          paddingLeft: '1.5rem',
                          margin: 0
                        }}>
                          {detailedHoroscope.suggestions.map((suggestion, index) => (
                            <li key={index} style={{ marginBottom: '0.5rem' }}>
                              {suggestion}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Quick Info */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                      <div>
                        <h4 style={{ color: '#D4AF37', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Key Dates:</h4>
                        <div style={{ color: '#F4E4BC', fontSize: '0.75rem' }}>
                          {detailedHoroscope.keyDates.join(', ')}
                        </div>
                      </div>
                      <div>
                        <h4 style={{ color: '#D4AF37', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Lucky Elements:</h4>
                        <div style={{ color: '#F4E4BC', fontSize: '0.75rem' }}>
                          Color: {detailedHoroscope.lucky.color} | Number: {detailedHoroscope.lucky.number}
                        </div>
                      </div>
                    </div>

                    {/* Comprehensive Horoscope Sections */}
                    {detailedHoroscope.sections && (
                      <div>
                        <h3 style={{
                          color: '#D4AF37',
                          fontSize: '1.25rem',
                          marginBottom: '1.5rem',
                          textAlign: 'center',
                          fontFamily: 'var(--font-playfair), serif'
                        }}>
                          🌟 COMPREHENSIVE HOROSCOPE ANALYSIS
                        </h3>
                        
                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                          {detailedHoroscope.sections.map((section: any, index: number) => (
                            <div key={section.id} style={{
                              background: 'rgba(11, 20, 38, 0.6)',
                              borderRadius: '0.75rem',
                              padding: '1.5rem',
                              border: '1px solid rgba(212, 175, 55, 0.2)',
                              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)'
                            }}>
                              <h4 style={{
                                color: '#D4AF37',
                                fontSize: '1.125rem',
                                marginBottom: '1rem',
                                fontFamily: 'var(--font-playfair), serif',
                                borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
                                paddingBottom: '0.5rem'
                              }}>
                                {section.title}
                              </h4>
                              <div style={{
                                color: '#F4E4BC',
                                fontSize: '0.875rem',
                                lineHeight: '1.6',
                                whiteSpace: 'pre-line'
                              }}>
                                {section.content}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tips */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
                      <div>
                        <h4 style={{ color: '#D4AF37', marginBottom: '0.5rem', fontSize: '0.875rem' }}>DO:</h4>
                        <ul style={{ color: '#F4E4BC', fontSize: '0.75rem', paddingLeft: '1rem' }}>
                          {detailedHoroscope.tipsDo.map((tip, i) => (
                            <li key={i}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 style={{ color: '#D4AF37', marginBottom: '0.5rem', fontSize: '0.875rem' }}>DON'T:</h4>
                        <ul style={{ color: '#F4E4BC', fontSize: '0.75rem', paddingLeft: '1rem' }}>
                          {detailedHoroscope.tipsDont.map((tip, i) => (
                            <li key={i}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Advanced Tarot */}
              <div style={mysticalStyles.card}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontFamily: 'var(--font-playfair), serif',
                  color: '#D4AF37',
                  marginBottom: '1rem',
                  textAlign: 'center'
                }}>
                  ADVANCED TAROT
                </h3>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    color: '#F4E4BC',
                    marginBottom: '0.5rem'
                  }}>
                    Spread Type:
                  </label>
                  <select
                    value={selectedSpread}
                    onChange={(e) => setSelectedSpread(e.target.value)}
                    style={mysticalStyles.input}
                  >
                    {Object.entries(TAROT_SPREADS).map(([key, spread]) => (
                      <option key={key} value={key}>
                        {spread.name} ({spread.positions.length} cards)
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    color: '#F4E4BC',
                    marginBottom: '0.5rem'
                  }}>
                    Your Question (optional):
                  </label>
                  <textarea
                    value={tarotQuestion}
                    onChange={(e) => setTarotQuestion(e.target.value)}
                    placeholder="What guidance do you seek?"
                    style={{
                      ...mysticalStyles.input,
                      height: '4rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <button
                  onClick={handleAdvancedTarot}
                  disabled={tarotLoading}
                  style={{
                    ...mysticalStyles.button,
                    width: '100%',
                    marginBottom: '1rem',
                    opacity: tarotLoading ? 0.4 : 1
                  }}
                >
                  {tarotLoading ? "DRAWING CARDS..." : "DRAW ADVANCED SPREAD"}
                </button>

                {advancedTarot && (
                  <div>
                    <h4 style={{ color: '#D4AF37', marginBottom: '1rem', textAlign: 'center' }}>
                      {advancedTarot.spread.name.toUpperCase()} SPREAD
                    </h4>
                    
                    {/* Card Grid */}
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: advancedTarot.spread.name === 'celtic' ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '1rem',
                      marginBottom: '1.5rem'
                    }}>
                      {advancedTarot.cards.map((card, index) => (
                        <TarotCardComponent
                          key={index}
                          card={card}
                          position={advancedTarot.spread.positions[index]}
                          showImage={true}
                        />
                      ))}
                    </div>

                    <div>
                      <h4 style={{ color: '#D4AF37', marginBottom: '0.75rem' }}>Reading:</h4>
                      <div style={{
                        color: '#F4E4BC',
                        fontSize: '0.875rem',
                        lineHeight: '1.6',
                        whiteSpace: 'pre-line',
                        background: 'rgba(11, 20, 38, 0.5)',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(212, 175, 55, 0.2)'
                      }}>
                        {advancedTarot.readingText}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '2rem 1rem',
        borderTop: '1px solid rgba(212, 175, 55, 0.2)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          marginBottom: '1rem'
        }}>
          <div style={{
            width: '0.5rem',
            height: '0.5rem',
            backgroundColor: 'rgba(212, 175, 55, 0.4)',
            borderRadius: '50%'
          }}></div>
          <div style={{
            width: '0.25rem',
            height: '0.25rem',
            backgroundColor: 'rgba(212, 175, 55, 0.3)',
            borderRadius: '50%'
          }}></div>
          <div style={{
            width: '0.5rem',
            height: '0.5rem',
            backgroundColor: 'rgba(212, 175, 55, 0.4)',
            borderRadius: '50%'
          }}></div>
        </div>
        <p style={{
          color: 'rgba(212, 175, 55, 0.7)',
          fontSize: '0.875rem',
          fontFamily: 'var(--font-inter), sans-serif'
        }}>
          For entertainment and reflection. Not a substitute for professional advice.
        </p>
      </footer>
    </div>
  );
}