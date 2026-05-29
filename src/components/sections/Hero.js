'use client';
import { useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useLanguage } from '@/context/LanguageContext';
import useIsMobile from '@/lib/useIsMobile';
import { FiArrowDown, FiGithub, FiLinkedin, FiInstagram, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

/* ══════════════════════════════════════════
   ANIMATIONS
   ══════════════════════════════════════════ */

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(0.98); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(1deg); }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 15px rgba(139, 92, 246, 0.2), 0 0 45px rgba(139, 92, 246, 0.08); }
  50% { box-shadow: 0 0 25px rgba(139, 92, 246, 0.35), 0 0 60px rgba(139, 92, 246, 0.15); }
`;

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
  40% { transform: translateY(-6px) translateX(-50%); }
  60% { transform: translateY(-3px) translateX(-50%); }
`;

const morphBlob = keyframes`
  0%, 100% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: rotate(0deg) scale(1); }
  50% { border-radius: 30% 70% 58% 42% / 70% 55% 45% 30%; transform: rotate(180deg) scale(0.98); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-40px); filter: blur(5px); }
  to { opacity: 1; transform: translateX(0); filter: blur(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(40px); filter: blur(5px); }
  to { opacity: 1; transform: translateX(0); filter: blur(0); }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(30px); filter: blur(4px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

/* ══════════════════════════════════════════
   STYLED COMPONENTS
   ══════════════════════════════════════════ */

const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: visible;
  padding: 6rem 0 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 5rem 0 1rem;
    min-height: 100vh;
  }
`;

const BgLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
`;

const GridPattern = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(${({ theme }) => theme.colors.border}44 1px, transparent 1px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.border}44 1px, transparent 1px);
  background-size: 80px 80px;
  opacity: 0.15;
  mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, black 20%, transparent 100%);
`;

const GradientMesh = styled.div`
  position: absolute;
  width: ${({ $size }) => $size || '500px'};
  height: ${({ $size }) => $size || '500px'};
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  right: ${({ $right }) => $right};
  bottom: ${({ $bottom }) => $bottom};
  background: ${({ $color }) => $color};
  filter: blur(${({ $blur }) => $blur || '100px'});
  opacity: ${({ $opacity }) => $opacity || '0.25'};
  animation: ${morphBlob} ${({ $speed }) => $speed || '15s'} ease-in-out infinite;

  @media (max-width: 768px) {
    animation: none;
    border-radius: 50%;
    width: ${({ $size }) => {
      const val = parseInt($size) || 500;
      return `${Math.floor(val * 0.5)}px`;
    }};
    height: ${({ $size }) => {
      const val = parseInt($size) || 500;
      return `${Math.floor(val * 0.5)}px`;
    }};
  }
`;

const ParticleCanvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
`;

const ColorOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background-color: transparent;
  pointer-events: none;
`;

const HeroContainer = styled.div`
  position: relative;
  z-index: 10;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 3rem;
  align-items: center;
  width: 100%;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2.5rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: 1.5rem;
    padding: 0 1.25rem;
  }
`;

const TextColumn = styled.div`
  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    order: 2;
  }
`;

const Greeting = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 1.25rem;
  padding: 0.4rem 1rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.accentGlow};
  border: 1px solid ${({ theme }) => theme.colors.accent}25;
  opacity: 0;
  animation: ${slideUp} 0.8s ease forwards;
  animation-delay: 0.3s;
`;

const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10B981;
  animation: ${pulse} 2s ease-in-out infinite;
`;

const NameWrapper = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.75rem, 5.5vw, 4.5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -2px;
  margin-bottom: 1.25rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    letter-spacing: -1px;
  }
`;

const NameLine = styled.div`
  overflow: hidden;
  display: block;
`;

const NameText = styled.span`
  display: inline-block;
  opacity: 0;
  animation: ${slideInLeft} 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  animation-delay: ${({ $delay }) => $delay || '0.5s'};
  color: ${({ theme }) => theme.colors.text};
`;

const GradientName = styled.span`
  display: inline-block;
  opacity: 0;
  animation: ${slideInRight} 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  animation-delay: ${({ $delay }) => $delay || '0.7s'};
  background: ${({ theme }) => theme.colors.gradient};
  background-size: 200% 200%;
  animation-name: ${slideInRight}, ${gradientShift};
  animation-duration: 0.9s, 4s;
  animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94), ease;
  animation-fill-mode: forwards, none;
  animation-delay: ${({ $delay }) => $delay || '0.7s'}, 0s;
  animation-iteration-count: 1, infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const RoleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  opacity: 0;
  animation: ${fadeIn} 0.5s ease forwards;
  animation-delay: 1s;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    margin-bottom: 0.75rem;
  }
`;

const RoleLine = styled.div`
  width: 30px;
  height: 2px;
  background: ${({ theme }) => theme.colors.accent};
`;

const RoleText = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.accent};
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: 600;
`;

const Subtitle = styled.p`
  font-size: clamp(0.95rem, 1.4vw, 1.15rem);
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 500px;
  line-height: 1.7;
  margin-bottom: 2rem;
  opacity: 0;
  animation: ${slideUp} 0.8s ease forwards;
  animation-delay: 1.1s;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    margin-left: auto;
    margin-right: auto;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 0.95rem;
    margin-bottom: 1.25rem;
  }

  strong {
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }
`;

const HeroActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  opacity: 0;
  animation: ${slideUp} 0.8s ease forwards;
  animation-delay: 1.3s;
  flex-wrap: wrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }
`;

const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #fff;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  white-space: nowrap;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px ${({ theme }) => theme.colors.accentGlow};
    &::before { transform: translateX(100%); }
  }

  @media (max-width: 480px) {
    padding: 0.75rem 1.5rem;
    font-size: 0.85rem;
  }
`;

const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(10px);
  white-space: nowrap;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
    color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 6px 20px ${({ theme }) => theme.colors.accentGlow};
  }

  @media (max-width: 480px) {
    padding: 0.75rem 1.5rem;
    font-size: 0.85rem;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-top: 2rem;
  opacity: 0;
  animation: ${slideUp} 0.8s ease forwards;
  animation-delay: 1.5s;
  flex-wrap: wrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    margin-top: 1.25rem;
    gap: 0.5rem;
  }
`;

const SocialIcon = styled.a`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1rem;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(10px);
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px) rotate(-2deg);
    box-shadow: 0 6px 20px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const AvatarColumn = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    order: 1;
  }
`;

const AvatarWrapper = styled.div`
  position: relative;
  width: 520px;
  height: 292px;
  animation: ${float} 6s ease-in-out infinite;
  /* NO overflow:hidden here — badges must float outside the card */

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    width: 420px;
    height: 236px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    width: 310px;
    height: 174px;
    animation: none;
  }
`;

/* Inner frame — clips only the photo, not the badges */
const ImageFrame = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(139, 92, 246, 0.22);
  z-index: 1;
`;

const AvatarGlow = styled.div`
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.gradient};
  opacity: 0.12;
  filter: blur(35px);
  animation: ${glow} 4s ease-in-out infinite;

  @media (max-width: 768px) {
    animation: none;
    filter: blur(20px);
    opacity: 0.08;
`;

const SkillTitle = styled.h3`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) translateZ(0);
  width: 100%;
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(4rem, 14vw, 18rem);
  font-weight: 900;
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  line-height: 0.85;
  will-change: opacity, transform, visibility;
  letter-spacing: -3px;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    font-size: clamp(3.5rem, 16vw, 7rem);
    top: 45%;
  }
`;

const SkillBarsContainer = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  inset-inline-start: auto;
  inset-inline-end: 5%;
  pointer-events: none;
  z-index: 5;
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  gap: 0.75rem;
  width: 40%;
  justify-content: flex-start;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    width: 90%;
    inset-inline-end: 5%;
    inset-inline-start: 5%;
    padding-top: 0;
    align-content: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
`;

const SkillBarWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 0.75rem;
  font-weight: 600;
  box-shadow: ${({ theme }) => theme.colors.shadowLg};
  overflow: hidden;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text};
  visibility: hidden;
  opacity: 0;
  width: 50px;
  will-change: opacity, transform, width, visibility;
  transform: translateZ(0);
`;

const SkillFill = styled.div`
  position: absolute;
  inset-inline-start: 0;
  top: 0;
  height: 100%;
  width: 0%;
  background: ${({ $color }) => $color};
  opacity: 0.12;
  z-index: 0;
`;

const BadgeContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  padding: 0.4rem 0.85rem;
  gap: 0.4rem;
  width: 100%;
`;

const SkillPercent = styled.span`
  margin-inline-start: auto;
  opacity: 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  color: ${({ $color }) => $color};
`;

const BadgeEmoji = styled.span`font-size: 1rem;`;

const OrbitRing = styled.div`
  position: absolute;
  inset: -20px;
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: 50%;
  animation: spin 30s linear infinite;
  z-index: 1;
  opacity: 0.35;

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const OrbitDot = styled.div`
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  top: ${({ $top }) => $top};
  inset-inline-start: ${({ $left }) => $left};
  inset-inline-end: ${({ $right }) => $right};
  bottom: ${({ $bottom }) => $bottom};
  box-shadow: 0 0 10px ${({ $color }) => $color}66;

  @media (max-width: 768px) {
    box-shadow: none;
  }
`;
const OrbitalBadgeWrapper = styled.div`
  position: absolute;
  z-index: 10;
  top: ${({ $top }) => $top};
  
  /* Left badges */
  ${({ $isLeft, $offset, $isRTL }) => $isLeft && `
    left: ${$isRTL ? 'auto' : `-${$offset}px`};
    right: ${$isRTL ? `-${$offset}px` : 'auto'};
  `}
  
  /* Right badges */
  ${({ $isLeft, $offset, $isRTL }) => !$isLeft && `
    right: ${$isRTL ? 'auto' : `-${$offset}px`};
    left: ${$isRTL ? `-${$offset}px` : 'auto'};
  `}
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    ${({ $isLeft, $offsetMobile, $isRTL }) => $isLeft && `
      left: ${$isRTL ? 'auto' : `-${$offsetMobile}px`};
      right: ${$isRTL ? `-${$offsetMobile}px` : 'auto'};
    `}
    ${({ $isLeft, $offsetMobile, $isRTL }) => !$isLeft && `
      right: ${$isRTL ? 'auto' : `-${$offsetMobile}px`};
      left: ${$isRTL ? `-${$offsetMobile}px` : 'auto'};
    `}
  }
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  animation: ${bounce} 2.5s ease infinite;
  cursor: pointer;
  z-index: 10;
  @media (max-width: 480px) { display: none; }
`;

const ScrollMouse = styled.div`
  width: 24px;
  height: 38px;
  border-radius: 12px;
  border: 2px solid ${({ theme }) => theme.colors.accent};
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 6px;
    left: 50%;
    transform: translateX(-50%);
    width: 3px;
    height: 6px;
    border-radius: 2px;
    background: ${({ theme }) => theme.colors.accent};
    animation: ${keyframes`
      0%, 100% { opacity: 1; transform: translateX(-50%) translateY(0); }
      50% { opacity: 0.3; transform: translateX(-50%) translateY(6px); }
    `} 1.5s ease-in-out infinite;
  }
`;

const ScrollText = styled.span`
  font-size: 0.6rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

/* ══════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════ */

export default function Hero() {
  const { t, isRTL } = useLanguage();
  const isMobile = useIsMobile();
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const avatarRef = useRef(null);
  const heroRef = useRef(null);
  const textColumnRef = useRef(null);
  const avatarColumnRef = useRef(null);

  /* ── 10 Badges Config ── */
  const BADGES = [
    { name: 'HTML', emoji: '🌐', color: '#E34F26', percent: '95%' },
    { name: 'CSS', emoji: '🎨', color: '#1572B6', percent: '90%' },
    { name: 'JavaScript', emoji: '🟨', color: '#F7DF1E', percent: '90%' },
    { name: 'TypeScript', emoji: '🟦', color: '#3178C6', percent: '75%' },
    { name: 'React', emoji: '⚛️', color: '#61DAFB', percent: '90%' },
    { name: 'Next.js', emoji: '▲', color: '#ffffff', percent: '85%' },
    { name: 'Tailwind CSS', emoji: '🍃', color: '#06B6D4', percent: '90%' },
    { name: 'Node.js', emoji: '🟢', color: '#68A063', percent: '80%' },
    { name: 'MongoDB', emoji: '🍃', color: '#47A248', percent: '80%' },
    { name: 'GitHub', emoji: '🐙', color: '#ffffff', percent: '85%' },
  ];

  /* ── GSAP ScrollTrigger — pin hero ── */
  useEffect(() => {
    if (!heroRef.current || isMobile === undefined) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: isMobile ? '+=150%' : '+=250%',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.5,
          refreshPriority: 1,
        }
      });

      // Animate text column to disappear smoothly
      tl.to(textColumnRef.current, {
        opacity: 0,
        x: isRTL ? 50 : -50,
        duration: 1,
        ease: 'power1.inOut'
      }, 0);

      // Animate avatar to move from right to left (reverse for RTL)
      tl.to(avatarColumnRef.current, {
        x: () => {
          if (isMobile) return 0;
          return isRTL ? window.innerWidth * 0.35 : -window.innerWidth * 0.35;
        },
        y: () => {
          if (isMobile) return -60;
          return 0;
        },
        scale: () => {
          if (isMobile) return 0.85;
          return 0.9;
        },
        duration: 1,
        ease: 'power1.inOut'
      }, 0);

      // On mobile, fade out avatar portrait as the skills list fades in to avoid overlap
      if (isMobile) {
        tl.to(avatarColumnRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: 'power1.in'
        }, 0.5);
      }

      // Animate scroll indicator to fade out
      tl.to('.scroll-indicator-hero', {
        opacity: 0,
        duration: 0.3
      }, 0);

      const orbitalBadges = gsap.utils.toArray('.orbital-badge');
      const skillBars = gsap.utils.toArray('.skill-bar-wrapper');

      // Reset states initially
      tl.set('.hero-color-overlay', { backgroundColor: 'transparent' }, 0);
      tl.set(skillBars, { autoAlpha: 0, width: 50, scale: 0.2 }, 0);
      tl.set('.skill-title', { autoAlpha: 0 }, 0);

      // Reveal the title watermark
      tl.to('.skill-title', {
        autoAlpha: 0.04,
        duration: 2,
        ease: 'power2.out'
      }, 0.8);

      // Stagger badges
      orbitalBadges.forEach((badge, index) => {
        const startTime = 0.4 + index * 0.12;
        const impactTime = startTime + 0.3;

        const angle = (Math.PI * 2 * index) / orbitalBadges.length;
        const radius = isMobile ? 120 : 260;
        const targetX = Math.cos(angle) * radius * (isRTL ? -1 : 1);
        const targetY = Math.sin(angle) * radius;

        tl.to(badge, {
          x: targetX,
          y: targetY,
          duration: 0.3,
          ease: 'power2.in'
        }, startTime);

        tl.to(badge, {
          scale: 2.2,
          autoAlpha: 0,
          duration: 0.15,
          ease: 'power1.out'
        }, impactTime);

        const skillBar = skillBars[index];
        const targetWidth = isMobile ? '48%' : 180;

        tl.to(skillBar, {
          autoAlpha: 1,
          scale: 1,
          width: targetWidth,
          duration: 0.4,
          ease: 'back.out(1.2)'
        }, impactTime);

        tl.to(skillBar.querySelector('.skill-fill'), {
          width: (i, el) => el.getAttribute('data-percent'),
          duration: 0.4,
          ease: 'power2.out'
        }, impactTime + 0.1);

        tl.to(skillBar.querySelector('.skill-percent'), {
          opacity: 1,
          duration: 0.2
        }, impactTime + 0.2);
      });

    }, heroRef);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [isRTL, isMobile]);

  /* ── Particle field (very lightweight, 60% reduction) ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isMobile === undefined) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    let resizeTimeout;
    const handleResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 100);
    };
    window.addEventListener('resize', handleResize);

    const createParticles = () => {
      particles = [];
      const count = isMobile ? 8 : Math.min(30, Math.floor(window.innerWidth / 40));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2.0 + 0.5,
          opacity: Math.random() * 0.3 + 0.1,
          hue: Math.random() > 0.5 ? 260 : 290,
        });
      }
    };
    createParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x: mx, y: my } = mouseRef.current;

      particles.forEach((p, i) => {
        const dx = mx - p.x;
        const dy = my - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 22500) { // 150 * 150 = 22500
          const dist = Math.sqrt(distSq);
          const force = (150 - dist) / 150;
          p.x -= dx * force * 0.01;
          p.y -= dy * force * 0.01;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 65%, 65%, ${p.opacity})`;
        ctx.fill();

        if (!isMobile) {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx2 = p.x - p2.x;
            const dy2 = p.y - p2.y;
            const dist2Sq = dx2 * dx2 + dy2 * dy2;

            if (dist2Sq < 10000) { // 100 * 100 = 10000
              const d = Math.sqrt(dist2Sq);
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `hsla(${p.hue}, 50%, 60%, ${0.08 * (1 - d / 100)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      });
      animId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (!animId) animate();
      } else {
        if (animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      }
    });
    observer.observe(heroRef.current);

    const handleMouseMove = (e) => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  /* ── Interactive floating for avatar ── */
  useEffect(() => {
    if (isMobile === undefined || isMobile) return;
    const handleMove = (e) => {
      if (!avatarRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 15;
      const y = (e.clientY / window.innerHeight - 0.5) * 15;
      avatarRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [isMobile]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <HeroSection id="hero" ref={heroRef}>
      {/* ── Background ── */}
      <BgLayer>
        <GridPattern />
        <ColorOverlay className="hero-color-overlay" />
        <GradientMesh $color="radial-gradient(circle, #8b5cf6, #7c3aed)" $size="600px" $top="-15%" $left="5%" $speed="18s" $blur="120px" $opacity="0.15" />
        <GradientMesh $color="radial-gradient(circle, #1e3a8a, #1d4ed8)" $size="450px" $top="60%" $right="0%" $speed="22s" $blur="100px" $opacity="0.12" />
        <GradientMesh $color="radial-gradient(circle, #d946ef, #c026d3)" $size="350px" $bottom="-10%" $left="30%" $speed="25s" $blur="90px" $opacity="0.1" />
        <ParticleCanvas ref={canvasRef} />
      </BgLayer>

      {/* ── Content: Split Layout ── */}
      <HeroContainer>
        <SkillTitle className="skill-title">
          <span>{t('skills.title').substring(0, t('skills.title').lastIndexOf(' '))}</span>
          <br />
          <span>{t('skills.title').substring(t('skills.title').lastIndexOf(' ') + 1)}</span>
        </SkillTitle>

        <TextColumn ref={textColumnRef}>
          <Greeting>
            <StatusDot />
            {t('hero.greeting')}
          </Greeting>

          <NameWrapper>
            <NameLine>
              <NameText $delay="0.5s">{t('hero.name')} </NameText>
            </NameLine>
            <NameLine>
              <GradientName $delay="0.7s">{t('hero.lastName')}</GradientName>
            </NameLine>
          </NameWrapper>

          <RoleWrapper>
            <RoleLine />
            <RoleText>Full Stack Developer</RoleText>
          </RoleWrapper>

          <Subtitle>
            {t('hero.subtitle')}{' '}
            <strong>{t('hero.subtitleHighlight')}</strong>{' '}
            {t('hero.subtitleEnd')}
          </Subtitle>

          <HeroActions>
            <PrimaryBtn
              href="#projects"
              onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}
            >
              {t('hero.viewWork')} →
            </PrimaryBtn>
            <SecondaryBtn
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
            >
              {t('hero.getInTouch')}
            </SecondaryBtn>
          </HeroActions>

          <SocialLinks>
            <SocialIcon href="https://github.com/Jatin2148h" target="_blank" rel="noopener noreferrer" title="GitHub"><FiGithub /></SocialIcon>
            <SocialIcon href="https://www.linkedin.com/in/jatin-agrawal-861237306/" target="_blank" rel="noopener noreferrer" title="LinkedIn"><FiLinkedin /></SocialIcon>
            <SocialIcon href="https://www.instagram.com/jatin.originx/" target="_blank" rel="noopener noreferrer" title="Instagram"><FiInstagram /></SocialIcon>
            <SocialIcon href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918319611318'}`} target="_blank" rel="noopener noreferrer" title="WhatsApp"><FaWhatsapp /></SocialIcon>
            <SocialIcon href="mailto:agrawaljatin32@gmail.com" title="Email"><FiMail /></SocialIcon>
          </SocialLinks>
        </TextColumn>

        {/* ── Right: Realistic 3D character with Parallax ── */}
        <AvatarColumn ref={avatarColumnRef}>
          <AvatarWrapper ref={avatarRef}>
            <AvatarGlow />

            {/* ── Image Card (clips only the photo) ── */}
            <ImageFrame>
              <Image
                src="/avatar/jatin_avatar.png"
                alt="Jatin Agrawal — Software Engineer"
                fill
                sizes="(max-width: 640px) 620px, (max-width: 1024px) 840px, 1040px"
                priority
                quality={95}
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  WebkitUserDrag: 'none',
                }}
              />
            </ImageFrame>

            {/* ── Orbital Badges — outside ImageFrame so they overflow the card ── */}
            {BADGES.map((badge, index) => {
              const pseudoRandom1 = (index * 9) % 70;
              const top = `${pseudoRandom1 + 5}%`;
              const isLeft = index % 2 === 0;

              // Calculate offsets to place them outside the portrait image
              const offset = 60 + (index * 15) % 55; // ranges from 60px to 110px on desktop
              const offsetMobile = 15 + (index * 5) % 15; // ranges from 15px to 25px on mobile

              const delay = `${index * 0.4}s`;
              const speed = `${5 + (index % 3)}s`;

              return (
                <OrbitalBadgeWrapper
                  key={`orbit-${badge.name}`}
                  className="orbital-badge"
                  $top={top}
                  $isLeft={isLeft}
                  $offset={offset}
                  $offsetMobile={offsetMobile}
                  $isRTL={isRTL}
                >
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: '46px', height: '46px', borderRadius: '50%',
                    background: 'rgba(3, 7, 18, 0.65)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                    fontSize: '1.25rem',
                    animation: `float ${speed} ease-in-out infinite`,
                    animationDelay: delay
                  }}>
                    <BadgeEmoji>{badge.emoji}</BadgeEmoji>
                  </div>
                </OrbitalBadgeWrapper>
              );
            })}
          </AvatarWrapper>
        </AvatarColumn>

        {/* Right side Skill Bars (appear after scroll triggers impact) */}
        <SkillBarsContainer>
          {BADGES.map((badge, index) => (
            <SkillBarWrapper key={`skill-${badge.name}`} className="skill-bar-wrapper">
              <SkillFill className="skill-fill" $color={badge.color} data-percent={badge.percent} />
              <BadgeContent>
                <BadgeEmoji>{badge.emoji}</BadgeEmoji> {badge.name}
                <SkillPercent className="skill-percent" $color={badge.color}>{badge.percent}</SkillPercent>
              </BadgeContent>
            </SkillBarWrapper>
          ))}
        </SkillBarsContainer>
      </HeroContainer>

      {/* ── Glowing scroll indicator ── */}
      <ScrollIndicator className="scroll-indicator-hero" onClick={() => scrollTo('about')}>
        <ScrollMouse />
        <ScrollText>{t('hero.scroll')}</ScrollText>
      </ScrollIndicator>
    </HeroSection >
  );
}
