'use client';
import { useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import SectionWrapper from '@/components/SectionWrapper';
import { useLanguage } from '@/context/LanguageContext';
import { FiLayout, FiDatabase, FiPenTool, FiTerminal, FiCode, FiLayers } from 'react-icons/fi';

// TypeScript SVG Icon (inline, no external dependency)
const TypeScriptIcon = () => (
  <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="28">
    <rect width="400" height="400" rx="50" fill="#3178C6"/>
    <path d="M87.7 242.5v-16.6h79.4v16.6H131v95.3h-17.5v-95.3H87.7zM220 337.8v-16.6c6.1 3.2 12.6 5.6 19.4 7.2 6.8 1.6 13.4 2.4 19.8 2.4 3.3 0 6.4-.3 9.2-.9 2.8-.6 5.2-1.5 7.2-2.7 2-1.2 3.5-2.7 4.6-4.5 1.1-1.8 1.6-3.9 1.6-6.3 0-3-.8-5.6-2.5-7.8-1.7-2.2-3.9-4.2-6.8-6-2.9-1.8-6.2-3.5-10-5.1-3.8-1.6-7.9-3.3-12.1-5.1-11.5-4.8-20-10.5-25.5-17.1-5.5-6.6-8.3-14.7-8.3-24.2 0-7.2 1.4-13.4 4.3-18.5 2.9-5.1 6.7-9.3 11.6-12.6 4.9-3.3 10.5-5.7 16.9-7.3 6.4-1.6 13.1-2.4 20.1-2.4 7.2 0 13.7.5 19.5 1.6 5.8 1.1 11.2 2.5 16.1 4.4v15.9c-5.1-2.5-10.5-4.4-16.1-5.7-5.6-1.3-11.2-1.9-16.9-1.9-3.1 0-6 .3-8.7.9-2.7.6-5 1.5-7 2.7-2 1.2-3.5 2.7-4.7 4.5-1.2 1.8-1.7 3.9-1.7 6.3 0 2.8.7 5.2 2.1 7.2 1.4 2 3.4 3.8 6 5.5 2.6 1.7 5.8 3.3 9.4 4.9 3.7 1.6 7.8 3.3 12.4 5.1 6.2 2.5 11.6 5.2 16.2 8 4.6 2.8 8.5 5.9 11.6 9.4 3.1 3.5 5.4 7.3 7 11.6 1.6 4.2 2.4 9 2.4 14.2 0 7.7-1.5 14.2-4.5 19.4-3 5.2-7 9.5-12 12.8-5 3.3-10.8 5.7-17.4 7.1-6.6 1.4-13.5 2.2-20.8 2.2-7.2 0-14.2-.7-20.9-2.1-6.8-1.5-13-3.5-18.6-6.1z" fill="white"/>
  </svg>
);

const fillAnim = keyframes`
  from { width: 0%; }
  to   { width: 75%; }
`;

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  grid-auto-rows: minmax(220px, auto);
  
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: minmax(280px, auto);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.xl || '1280px'}) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 480px) {
    gap: 1rem;
  }
`;

const BentoCardWrapper = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.glassBorder};
  transition: all 0.3s ease;
  
  /* Layout handling based on props */
  ${({ $spanCols }) => $spanCols === 2 && `
    @media (min-width: 768px) { grid-column: span 2 / span 2; }
  `}
  ${({ $spanRows }) => $spanRows === 2 && `
    @media (min-width: 768px) { grid-row: span 2 / span 2; }
  `}

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    box-shadow: ${({ theme }) => theme.shadowLg};
  }
`;

const Spotlight = styled.div`
  pointer-events: none;
  position: absolute;
  inset: -1px;
  border-radius: ${({ theme }) => theme.radii.xl};
  opacity: 0;
  transition: opacity 0.3s ease;
  background: radial-gradient(
    600px circle at ${({ $x }) => $x}px ${({ $y }) => $y}px, 
    ${({ theme }) => theme.colors.accent}26,
    transparent 40%
  );

  ${BentoCardWrapper}:hover & {
    opacity: 1;
  }
`;

const CardContent = styled.div`
  position: relative;
  z-index: 10;
  height: 100%;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  
  ${({ $flexRowMd }) => $flexRowMd && `
    @media (min-width: 768px) {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  `}

  @media (max-width: 480px) {
    padding: 1.5rem;
  }
`;

const IconWrapper = styled.div`
  width: 3.5rem;
  height: 3.5rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.gradientSubtle};
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.accent};
  transition: transform 0.5s ease;
  z-index: 20;

  ${BentoCardWrapper}:hover & {
    transform: scale(1.1);
  }

  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.75rem;
  z-index: 20;
`;

const CardDesc = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
  margin-bottom: 2rem;
  z-index: 20;
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  z-index: 20;
`;

const TechTag = styled.span`
  padding: 0.35rem 0.75rem;
  background: ${({ theme }) => theme.name === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

// -- Graphics --

const FrontendGraphic = styled.div`
  display: none;
  @media (min-width: 768px) {
    display: block;
    position: absolute;
    right: -5%;
    top: 50%;
    transform: translateY(-50%);
    width: 400px;
    height: 300px;
    pointer-events: none;
    perspective: 1000px;
  }

  /* Right-to-Left support */
  [dir='rtl'] & {
    right: auto;
    left: -5%;
  }

  .perspective-container {
    width: 100%;
    height: 100%;
    position: relative;
    transition: transform 0.7s ease-out;
    transform-style: preserve-3d;
  }

  ${BentoCardWrapper}:hover .perspective-container {
    transform: rotateX(15deg) rotateY(-20deg) scale(1.05);
  }

  [dir='rtl'] ${BentoCardWrapper}:hover .perspective-container {
    transform: rotateX(15deg) rotateY(20deg) scale(1.05);
  }
`;

const BackendGraphic = styled.div`
  flex-grow: 1;
  position: relative;
  width: 100%;
  margin-top: 1rem;
  min-height: 160px;
  opacity: 0.4;
  transition: opacity 0.5s ease;
  z-index: 0;

  ${BentoCardWrapper}:hover & {
    opacity: 1;
  }
`;

const UIGraphic = styled.div`
  display: none;
  @media (min-width: 768px) {
    display: flex;
    width: 40%;
    justify-content: flex-end;
    align-items: center;
    position: relative;
    height: 100%;
    padding-left: 2rem;
  }

  [dir='rtl'] & {
    justify-content: flex-start;
    padding-left: 0;
    padding-right: 2rem;
  }

  .circle-container {
    width: 12rem;
    height: 12rem;
    background: rgba(30,41,59,0.3);
    border-radius: 50%;
    border: 1px solid rgba(51,65,85,0.5);
    position: relative;
    animation: spin 20s linear infinite;
    transition: border-color 0.5s ease;
  }

  ${BentoCardWrapper}:hover .circle-container {
    border-color: rgba(224,64,251,0.3); /* Theme accent color glow */
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

// -- Reusable Component --
const BentoCard = ({ children, spanCols, spanRows, flexRowMd }) => {
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <BentoCardWrapper 
      ref={cardRef} 
      onMouseMove={handleMouseMove}
      $spanCols={spanCols}
      $spanRows={spanRows}
    >
      <Spotlight $x={mousePosition.x} $y={mousePosition.y} />
      <CardContent $flexRowMd={flexRowMd}>
        {children}
      </CardContent>
    </BentoCardWrapper>
  );
};

const StyledSkillsSection = styled(SectionWrapper)`
  @media (max-width: 768px) {
    margin-top: 3.5rem;
  }
  @media (max-width: 480px) {
    margin-top: 2.5rem;
  }
`;

export default function Skills() {
  const { t } = useLanguage();

  return (
    <StyledSkillsSection id="skills" label={t('skills.label')} title={t('skills.title')} description={t('skills.description')}>
      <BentoGrid>
        
        {/* 1. Frontend Engineering (Spans 2 columns) */}
        <BentoCard spanCols={2} flexRowMd>
          <div style={{ flex: '1', zIndex: '20', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <IconWrapper><FiLayout /></IconWrapper>
            <CardTitle>{t('skills.frontend')}</CardTitle>
            <CardDesc style={{ maxWidth: '400px' }}>{t('skills.frontendDesc')}</CardDesc>
            <TechTags>
              {['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'].map(tech => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </TechTags>
          </div>

          <FrontendGraphic>
            <div className="perspective-container">
              {/* Back Window */}
              <div style={{ position: 'absolute', inset: '2rem 1rem', background: 'rgba(30,30,40,0.8)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', overflow: 'hidden', transform: 'translateZ(-50px)' }}>
                <div style={{ height: '1.5rem', background: 'rgba(20,20,30,1)', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', padding: '0 0.75rem', gap: '0.375rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4b5563' }} />
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4b5563' }} />
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4b5563' }} />
                </div>
                <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', opacity: 0.5 }}>
                  <div style={{ height: '0.75rem', width: '75%', background: '#374151', borderRadius: '0.375rem' }} />
                  <div style={{ height: '0.75rem', width: '50%', background: '#374151', borderRadius: '0.375rem' }} />
                </div>
              </div>

              {/* Front Window */}
              <div style={{ position: 'absolute', inset: '0.5rem', background: 'rgba(108,99,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '1rem', boxShadow: '0 0 40px rgba(108,99,255,0.2)', display: 'flex', flexDirection: 'column', overflow: 'hidden', transform: 'translateZ(40px)' }}>
                <div style={{ height: '1.5rem', background: 'rgba(30,30,60,0.5)', borderBottom: '1px solid rgba(108,99,255,0.2)', display: 'flex', alignItems: 'center', padding: '0 0.75rem', gap: '0.375rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} />
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
                </div>
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: 'rgba(108,99,255,0.2)', border: '1px solid rgba(108,99,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FiCode size={14} color="#a5b4fc" />
                    </div>
                    <div style={{ height: '0.75rem', width: '6rem', background: 'rgba(108,99,255,0.2)', borderRadius: '0.375rem' }} />
                  </div>
                  <div style={{ flex: 1, width: '100%', background: 'rgba(15,23,42,0.5)', borderRadius: '0.5rem', border: '1px solid rgba(108,99,255,0.1)', padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ height: '0.5rem', width: '100%', background: 'rgba(108,99,255,0.2)', borderRadius: '9999px' }} />
                    <div style={{ height: '0.5rem', width: '80%', background: 'rgba(108,99,255,0.2)', borderRadius: '9999px' }} />
                    <div style={{ height: '0.5rem', width: '66%', background: 'rgba(108,99,255,0.2)', borderRadius: '9999px' }} />
                  </div>
                </div>
              </div>
            </div>
          </FrontendGraphic>
        </BentoCard>

        {/* 2. Backend Architecture (Spans 1 column, 2 rows) */}
        <BentoCard spanCols={1} spanRows={2}>
          <IconWrapper><FiDatabase /></IconWrapper>
          <CardTitle>{t('skills.backend')}</CardTitle>
          <CardDesc>{t('skills.backendDesc')}</CardDesc>
          
          <BackendGraphic>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
              {[1, 2, 3].map((node) => (
                <div key={node} style={{ width: '100%', maxWidth: '180px', padding: '0.75rem', borderRadius: '0.5rem', background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <FiTerminal size={14} color="#10b981" />
                  <div style={{ height: '6px', width: '100%', background: '#334155', borderRadius: '9999px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: '#10b981', borderRadius: '9999px', width: `${(node / 3) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </BackendGraphic>

          <TechTags>
            {['Node.js', 'MongoDB'].map(tech => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
          </TechTags>
        </BentoCard>

        {/* 3. Version Control & Workflow (Spans 2 columns) */}
        <BentoCard spanCols={2} flexRowMd>
          <div style={{ flex: '1', zIndex: '20', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <IconWrapper><FiPenTool /></IconWrapper>
            <CardTitle>{t('skills.devops')}</CardTitle>
            <CardDesc style={{ maxWidth: '400px' }}>{t('skills.devopsDesc')}</CardDesc>
            <TechTags>
              {['GitHub', 'Git'].map(tech => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </TechTags>
          </div>

          <UIGraphic>
            <div className="circle-container">
              <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', width: '2rem', height: '2rem', borderRadius: '50%', background: 'rgba(224,64,251,0.2)', border: '1px solid rgba(224,64,251,0.5)', backdropFilter: 'blur(4px)' }} />
              <div style={{ position: 'absolute', bottom: '25%', right: '-0.5rem', width: '1.5rem', height: '1.5rem', borderRadius: '50%', background: 'rgba(108,99,255,0.2)', border: '1px solid rgba(108,99,255,0.5)', backdropFilter: 'blur(4px)' }} />
              <div style={{ position: 'absolute', bottom: '25%', left: '-0.5rem', width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.5)', backdropFilter: 'blur(4px)' }} />
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#475569' }}>
                <FiLayers size={40} />
              </div>
            </div>
          </UIGraphic>
        </BentoCard>

      </BentoGrid>
    </StyledSkillsSection>
  );
}
