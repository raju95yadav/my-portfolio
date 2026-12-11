'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import styled, { useTheme, keyframes } from 'styled-components';
import * as THREE from 'three';
import { useLanguage } from '@/context/LanguageContext';
import useIsMobile from '@/lib/useIsMobile';
import { profile } from '@/data/profile';
import {
  FiFileText,
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiAward,
  FiZap,
  FiChevronDown,
  FiChevronUp,
} from 'react-icons/fi';

const DESK_ITEMS = ['default', 'laptop', 'monitor', 'coffee', 'trophy'];

const FEATURED_BUILDS = [
  {
    id: 'talksphere',
    name: 'TalkSphere',
    tag: 'Socket.io • WebRTC • Gemini AI',
    summary: 'Real-time P2P voice/video & AI chat (<150ms signaling).',
    url: 'https://talk-sphere-pi.vercel.app/',
  },
  {
    id: 'glambeauty',
    name: 'Glam-Beauty',
    tag: 'JWT RBAC • Razorpay • Recharts',
    summary: 'Dual-portal e-commerce with idempotent webhooks & analytics.',
    url: 'https://beauty-glam-five.vercel.app',
  },
];

const CORE_STACK = ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'WebRTC', 'Socket.io'];

const shimmer = keyframes`
  0% { opacity: 0.45; }
  50% { opacity: 0.8; }
  100% { opacity: 0.45; }
`;

const AboutSection = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  background-color: transparent;
  overflow: hidden;
  font-family: ${({ theme }) => theme.fonts.body};

  @media (min-width: 769px) {
    height: 100vh;
    height: 100dvh;
    min-height: 760px;
    touch-action: none;
  }
`;

const CanvasContainer = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  touch-action: pan-y;

  @media (min-width: 769px) {
    touch-action: none;
  }
`;

const CanvasSkeleton = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(
    circle at 55% 50%,
    rgba(16, 185, 129, 0.08) 0%,
    rgba(14, 165, 233, 0.04) 40%,
    transparent 70%
  );
`;

const SkeletonPill = styled.div`
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.textMuted};
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.border};
  animation: ${shimmer} 1.4s ease-in-out infinite;
`;

const UILayer = styled.div`
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  z-index: 10;
  pointer-events: none;
  padding: 4.75rem 0.9rem 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 7rem;

  @media (min-width: 640px) {
    padding: 5.5rem 1.5rem 1.5rem;
  }

  @media (min-width: 769px) {
    position: absolute;
    inset: 0;
    min-height: 0;
    gap: 0.75rem;
    padding: 5.75rem 2.5rem 1.75rem;
  }
`;

const HeaderBox = styled.header`
  max-width: 40rem;
  width: 100%;
  pointer-events: auto;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 1rem 1.1rem;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: 640px) {
    padding: 1.2rem 1.45rem;
  }
`;

const HeaderTopRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  background-color: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(16, 185, 129, 0.1)'};
  border: 1px solid ${({ theme }) => theme.colors.accent}44;
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.7rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const TldrToggleBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.72rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  font-weight: 700;
  border: 1px solid
    ${({ $open, theme }) => ($open ? theme.colors.accent : theme.colors.border)};
  background: ${({ $open, theme }) =>
    $open ? `${theme.colors.accent}22` : theme.colors.bgSecondary};
  color: ${({ $open, theme }) => ($open ? theme.colors.accent : theme.colors.text)};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const TldrDrawer = styled.div`
  margin-bottom: 0.85rem;
  padding: 0.85rem 0.95rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(7, 11, 20, 0.88)' : theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.accent}44;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const TldrAvailability = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.71rem;
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 600;
  line-height: 1.45;
`;

const TldrActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const TldrLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.7rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 600;
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.gradient : theme.colors.surface};
  color: ${({ $primary, theme }) => ($primary ? '#ffffff' : theme.colors.text)};
  border: 1px solid
    ${({ $primary, theme }) => ($primary ? 'transparent' : theme.colors.border)};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ $primary, theme }) => ($primary ? '#ffffff' : theme.colors.accent)};
  }
`;

const InfoContent = styled.div`
  min-width: 0;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.35rem;
`;

const CardIcon = styled.span`
  font-size: 1.65rem;
  line-height: 1;
`;

const CardTitle = styled.h2`
  font-size: clamp(1.35rem, 2.8vw, 2rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.025em;
  margin: 0;
`;

const HighlightStrip = styled.div`
  display: inline-block;
  margin-bottom: 0.45rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
`;

const CardDesc = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  line-height: 1.55;
  margin: 0;
`;

const StackPillsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.6rem;
`;

const StackPill = styled.span`
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 600;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.05)'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`;

const BuildSwitcherBox = styled.div`
  margin-top: 0.65rem;
  padding: 0.6rem 0.75rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(15, 23, 42, 0.65)' : theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

const BuildTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const BuildTabBtn = styled.button`
  padding: 0.24rem 0.6rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 700;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.border)};
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.accent}20` : 'transparent'};
  color: ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.textSecondary)};
`;

const BuildMetaText = styled.p`
  margin: 0;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.45;
`;

const ActionCtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  margin-top: 0.75rem;
`;

const HudCtaBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.48rem 0.95rem;
  min-height: 36px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const HudCtaLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.48rem 0.95rem;
  min-height: 36px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const QuickSelectRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const QuickSelectBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.34rem 0.7rem;
  min-height: 32px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 600;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.border)};
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.accent}22` : theme.colors.bgSecondary};
  color: ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.textSecondary)};
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const KeyboardHint = styled.span`
  display: none;

  @media (min-width: 769px) {
    display: inline-flex;
    margin-inline-start: auto;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.64rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const BottomBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
  pointer-events: auto;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 0.9rem 1.15rem;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: 640px) {
    padding: 1rem 1.5rem;
    gap: 1rem;
  }
`;

const MetricsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem 1.25rem;
  width: 100%;

  @media (min-width: 540px) {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    align-items: center;
    width: auto;
  }
`;

const MetricItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const MetricVal = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.25rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

const MetricLbl = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const ResumeBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 1.35rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.25s ease;

  @media (max-width: 539px) {
    width: 100%;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const CAMERA_TARGETS = {
  default: { look: [0, 1.0, 0], angleOffset: 0 },
  laptop: { look: [-1.4, 0.7, 0.5], angleOffset: -0.14 },
  monitor: { look: [0, 1.35, -0.6], angleOffset: 0 },
  coffee: { look: [1.3, 0.55, 0.5], angleOffset: 0.12 },
  trophy: { look: [1.7, 0.85, -0.3], angleOffset: 0.18 },
};

export default function About() {
  const { t, isRTL } = useLanguage();
  const themeContext = useTheme();
  const isMobile = useIsMobile();
  const sectionRef = useRef(null);
  const mountRef = useRef(null);
  const [activeKey, setActiveKey] = useState('default');
  const [selectedBuildIdx, setSelectedBuildIdx] = useState(0);
  const [tldrOpen, setTldrOpen] = useState(false);
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const sceneElementsRef = useRef({});
  const activeKeyRef = useRef('default');
  const selectionSourceRef = useRef('pill');
  const isInViewRef = useRef(false);

  const itemsMap = t('about.items') || {};
  const metrics = Array.isArray(t('about.metrics')) ? t('about.metrics') : profile.metrics;

  const handleSelectItem = useCallback(
    (dataKey, source = 'pill') => {
      const nextKey = DESK_ITEMS.includes(dataKey) ? dataKey : 'default';
      selectionSourceRef.current = source;
      if (activeKeyRef.current === nextKey) return;
      activeKeyRef.current = nextKey;
      setActiveKey(nextKey);
    },
    []
  );

  // Track section visibility + ArrowLeft / ArrowRight cycling
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.35 }
    );
    observer.observe(el);

    const onKeyDown = (e) => {
      if (!isInViewRef.current) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;

      e.preventDefault();
      const idx = DESK_ITEMS.indexOf(activeKeyRef.current);
      const step = e.key === 'ArrowRight' ? (isRTL ? -1 : 1) : isRTL ? 1 : -1;
      const nextIdx = (idx + step + DESK_ITEMS.length) % DESK_ITEMS.length;
      handleSelectItem(DESK_ITEMS[nextIdx], 'pill');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleSelectItem, isRTL]);

  useEffect(() => {
    if (!mountRef.current || isMobile === undefined) return;

    const initialThemeName = themeContext?.name || 'dark';
    const initialBgColor = themeContext?.colors?.bg || '#0A0A1A';

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;
    const initialDensity = initialThemeName === 'dark' ? 0.025 : 0.012;
    const aspect = width / Math.max(1, height);
    const initialFov = aspect < 0.85 ? 50 : aspect < 1.1 ? 42 : 35;

    const camera = new THREE.PerspectiveCamera(initialFov, aspect, 0.1, 100);
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(initialBgColor, initialDensity);

    const distanceScale = aspect < 0.85 ? 1.25 : 1;
    const baseRadius = Math.sqrt(12 * 12 + 15 * 15) * distanceScale;
    const baseAngle = Math.atan2(12, 15);
    const baseHeight = 10 * distanceScale;

    camera.position.set(12 * distanceScale, baseHeight, 15 * distanceScale);
    const currentLookAt = new THREE.Vector3(0, 1, 0);
    const targetLookAt = new THREE.Vector3(0, 1, 0);
    camera.lookAt(currentLookAt);

    const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfff0dd, 1.2);
    dirLight.position.set(5, 12, 8);
    if (!isMobile) {
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      dirLight.shadow.camera.near = 0.5;
      dirLight.shadow.camera.far = 25;
      dirLight.shadow.camera.left = -10;
      dirLight.shadow.camera.right = 10;
      dirLight.shadow.camera.top = 10;
      dirLight.shadow.camera.bottom = -10;
      dirLight.shadow.bias = -0.001;
    }
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xcceeff, 0.4);
    fillLight.position.set(-5, 5, -5);
    scene.add(fillLight);

    const monitorLight = new THREE.PointLight(0x10b981, 1.4, 8);
    monitorLight.position.set(0, 3, 1);
    scene.add(monitorLight);

    const interactables = [];
    const textureLoader = new THREE.TextureLoader();
    const photoTexture = textureLoader.load(profile.avatar);

    const mats = {
      wood: new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.8 }),
      silver: new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 0.5, roughness: 0.4 }),
      darkSilver: new THREE.MeshStandardMaterial({ color: 0x808080, metalness: 0.6, roughness: 0.5 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.7 }),
      screen: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.2 }),
      photoScreen: new THREE.MeshStandardMaterial({ map: photoTexture, roughness: 0.25, emissive: 0x111111 }),
      white: new THREE.MeshStandardMaterial({ color: 0xf3f4f6, roughness: 0.2 }),
      coffee: new THREE.MeshStandardMaterial({ color: 0x3b2818, roughness: 0.1 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.8, roughness: 0.2 }),
      leaf: new THREE.MeshStandardMaterial({ color: 0x2e8b57, roughness: 0.7 }),
      pot: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 }),
    };

    function createMesh(geometry, material, castShadow = true) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      return mesh;
    }

    const floor = createMesh(
      new THREE.PlaneGeometry(50, 50),
      new THREE.MeshStandardMaterial({ color: initialBgColor, roughness: 1 }),
      false
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3;
    scene.add(floor);

    const gridColor = initialThemeName === 'dark' ? 0x1e293b : 0xe2e8f0;
    const grid = new THREE.GridHelper(50, 50, gridColor, gridColor);
    grid.material.vertexColors = false;
    grid.material.color.setHex(gridColor);
    grid.position.y = -2.99;
    scene.add(grid);

    sceneElementsRef.current = {
      scene,
      floorMaterial: floor.material,
      gridMaterial: grid.material,
      ambientLight,
      dirLight,
    };

    const deskGroup = new THREE.Group();
    const top = createMesh(new THREE.BoxGeometry(14, 0.4, 7), mats.wood);
    top.position.y = -0.2;

    const legGeo = new THREE.CylinderGeometry(0.15, 0.1, 2.8);
    [
      [-6.5, -1.6, -3],
      [6.5, -1.6, -3],
      [-6.5, -1.6, 3],
      [6.5, -1.6, 3],
    ].forEach((pos) => {
      const leg = createMesh(legGeo, mats.dark);
      leg.position.set(...pos);
      deskGroup.add(leg);
    });
    deskGroup.add(top);
    scene.add(deskGroup);

    const laptop = new THREE.Group();
    const lBase = createMesh(new THREE.BoxGeometry(2.6, 0.1, 1.8), mats.silver);
    lBase.position.y = 0.05;
    const lKeyboard = createMesh(new THREE.BoxGeometry(2.2, 0.11, 1.0), mats.dark);
    lKeyboard.position.set(0, 0.05, -0.1);
    const lScreen = createMesh(new THREE.BoxGeometry(2.6, 1.7, 0.1), mats.silver);
    lScreen.position.set(0, 0.9, -0.85);
    lScreen.rotation.x = -Math.PI / 15;
    const lDisplay = createMesh(new THREE.BoxGeometry(2.4, 1.5, 0.11), mats.screen);
    lDisplay.position.set(0, 0.9, -0.85);
    lDisplay.rotation.x = -Math.PI / 15;
    laptop.add(lBase, lKeyboard, lScreen, lDisplay);
    laptop.position.set(-3.5, 0, 1.5);
    laptop.rotation.y = Math.PI / 6;
    laptop.userData = { id: 'laptop', originalY: 0, hoverScale: 1.06 };
    scene.add(laptop);
    interactables.push(laptop);

    const monitor = new THREE.Group();
    const mBase = createMesh(new THREE.BoxGeometry(1.5, 0.1, 1.2), mats.darkSilver);
    mBase.position.y = 0.05;
    const mNeck = createMesh(new THREE.CylinderGeometry(0.1, 0.15, 1.5), mats.darkSilver);
    mNeck.position.set(0, 0.8, -0.2);
    mNeck.rotation.x = Math.PI / 16;
    const mBody = createMesh(new THREE.BoxGeometry(5.0, 3.0, 0.2), mats.dark);
    mBody.position.set(0, 2.0, 0);
    const mDisplayMats = [mats.dark, mats.dark, mats.dark, mats.dark, mats.photoScreen, mats.dark];
    const mDisplay = createMesh(new THREE.BoxGeometry(4.8, 2.8, 0.22), mDisplayMats);
    mDisplay.position.set(0, 2.0, 0);
    mDisplay.userData.isGlow = true;
    monitor.add(mBase, mNeck, mBody, mDisplay);
    monitor.position.set(0, 0, -1.5);
    monitor.userData = { id: 'monitor', originalY: 0, hoverScale: 1.03 };
    scene.add(monitor);
    interactables.push(monitor);

    const coffee = new THREE.Group();
    const cCup = createMesh(new THREE.CylinderGeometry(0.35, 0.28, 0.7, 16), mats.white);
    cCup.position.y = 0.35;
    const cHandle = createMesh(new THREE.TorusGeometry(0.18, 0.06, 8, 16), mats.white);
    cHandle.position.set(0.35, 0.35, 0);
    cHandle.rotation.y = Math.PI / 2;
    const cLiquid = createMesh(new THREE.CylinderGeometry(0.32, 0.32, 0.65, 16), mats.coffee);
    cLiquid.position.y = 0.36;
    coffee.add(cCup, cHandle, cLiquid);
    coffee.position.set(3.5, 0, 1.5);
    coffee.rotation.y = -Math.PI / 4;
    coffee.userData = { id: 'coffee', originalY: 0, hoverScale: 1.1 };
    scene.add(coffee);
    interactables.push(coffee);

    const trophy = new THREE.Group();
    const tBase = createMesh(new THREE.BoxGeometry(0.8, 0.4, 0.8), mats.dark);
    tBase.position.y = 0.2;
    const tStem = createMesh(new THREE.CylinderGeometry(0.05, 0.15, 0.7), mats.gold);
    tStem.position.y = 0.75;
    const tCup = createMesh(new THREE.CylinderGeometry(0.4, 0.05, 0.6), mats.gold);
    tCup.position.y = 1.4;
    const tHandleL = createMesh(new THREE.TorusGeometry(0.2, 0.04, 8, 16), mats.gold);
    tHandleL.position.set(-0.4, 1.4, 0);
    const tHandleR = createMesh(new THREE.TorusGeometry(0.2, 0.04, 8, 16), mats.gold);
    tHandleR.position.set(0.4, 1.4, 0);
    trophy.add(tBase, tStem, tCup, tHandleL, tHandleR);
    trophy.position.set(4.5, 0, -1.0);
    trophy.userData = { id: 'trophy', originalY: 0, hoverScale: 1.1 };
    scene.add(trophy);
    interactables.push(trophy);

    const plant = new THREE.Group();
    const pPot = createMesh(new THREE.CylinderGeometry(0.5, 0.35, 0.8, 12), mats.pot);
    pPot.position.y = 0.4;
    const leafGeo = new THREE.DodecahedronGeometry(0.3, 0);
    for (let i = 0; i < 5; i++) {
      const leaf = createMesh(leafGeo, mats.leaf);
      const angle = (i / 5) * Math.PI * 2;
      leaf.position.set(Math.cos(angle) * 0.2, 0.85 + (i % 2) * 0.15, Math.sin(angle) * 0.2);
      leaf.rotation.set(i * 0.5, i * 0.8, i * 0.3);
      leaf.scale.set(1, 1.5, 1);
      plant.add(leaf);
    }
    plant.add(pPot);
    plant.position.set(-5, 0, -1.5);
    scene.add(plant);

    // Render initial frame immediately and clear loading skeleton
    renderer.render(scene, camera);
    setIsCanvasReady(true);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredGroup = null;

    function checkIntersections() {
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(interactables, true);

      if (intersects.length > 0) {
        let object = intersects[0].object;
        while (object && !object.userData.id) {
          object = object.parent;
        }

        if (object && hoveredGroup !== object) {
          hoveredGroup = object;
          document.body.style.cursor = 'pointer';
          handleSelectItem(hoveredGroup.userData.id, 'hover');
        }
      } else if (hoveredGroup) {
        hoveredGroup = null;
        document.body.style.cursor = 'default';
        if (selectionSourceRef.current === 'hover') {
          handleSelectItem('default', 'hover');
        }
      }
    }

    function onPointerMove(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      let clientX = event.clientX;
      let clientY = event.clientY;
      if (event.touches && event.touches.length > 0) {
        clientX = event.touches[0].clientX;
        clientY = event.touches[0].clientY;
      }
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      checkIntersections();
    }

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('touchstart', onPointerMove, { passive: true });

    const clock = new THREE.Clock();
    let animationFrameId;
    let isVisible = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const time = clock.getElapsedTime();
      const objLerp = 1 - Math.exp(-14 * delta);
      const camLerp = 1 - Math.exp(-11 * delta);

      const focusedId = hoveredGroup
        ? hoveredGroup.userData.id
        : activeKeyRef.current !== 'default'
          ? activeKeyRef.current
          : null;

      interactables.forEach((group) => {
        const isFocused = group.userData.id === focusedId;
        const targetScale = isFocused ? group.userData.hoverScale : 1.0;
        const floatOffset = reducedMotion ? 0 : Math.sin(time * 2 + group.position.x) * 0.05;
        const targetY = group.userData.originalY + (isFocused ? 0.3 : 0) + floatOffset;

        group.position.y += (targetY - group.position.y) * objLerp;
        group.scale.x += (targetScale - group.scale.x) * objLerp;
        group.scale.y += (targetScale - group.scale.y) * objLerp;
        group.scale.z += (targetScale - group.scale.z) * objLerp;

        group.traverse((child) => {
          if (child.isMesh && child.material.emissive) {
            if (child.material.userData && child.material.userData.isGlow) return;
            const currentEmissive = child.material.emissive.getHex();
            const targetEmissive = isFocused ? 0x222222 : 0x000000;
            if (currentEmissive !== targetEmissive) {
              child.material.emissive.setHex(targetEmissive);
            }
          }
        });
      });

      const preset = CAMERA_TARGETS[activeKeyRef.current] || CAMERA_TARGETS.default;
      targetLookAt.set(...preset.look);
      currentLookAt.lerp(targetLookAt, camLerp);

      if (!reducedMotion) {
        const targetAngle = baseAngle + pointer.x * 0.45 + preset.angleOffset;
        const targetHeight = baseHeight - pointer.y * 2.5;
        const targetX = Math.sin(targetAngle) * baseRadius;
        const targetZ = Math.cos(targetAngle) * baseRadius;
        camera.position.x += (targetX - camera.position.x) * camLerp;
        camera.position.y += (targetHeight - camera.position.y) * camLerp;
        camera.position.z += (targetZ - camera.position.z) * camLerp;
      }

      camera.lookAt(currentLookAt);
      renderer.render(scene, camera);
    }

    const handleResize = () => {
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      const nextAspect = w / h;
      camera.fov = nextAspect < 0.85 ? 50 : nextAspect < 1.1 ? 42 : 35;
      camera.aspect = nextAspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio, 2));
      checkIntersections();
    };

    window.addEventListener('resize', handleResize);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      visibilityObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('touchstart', onPointerMove);

      scene.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((m) => m.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      photoTexture.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      document.body.style.cursor = 'default';
      sceneElementsRef.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  useEffect(() => {
    if (!sceneElementsRef.current.scene || !themeContext) return;
    const { scene, floorMaterial, gridMaterial, ambientLight, dirLight } = sceneElementsRef.current;

    const targetDensity = themeContext.name === 'dark' ? 0.025 : 0.012;
    const bgColor = new THREE.Color(themeContext.colors.bg);

    if (scene.fog) {
      scene.fog.color.copy(bgColor);
      scene.fog.density = targetDensity;
    }
    if (ambientLight) {
      ambientLight.intensity = themeContext.name === 'dark' ? 0.65 : 0.85;
    }
    if (dirLight) {
      dirLight.intensity = themeContext.name === 'dark' ? 1.2 : 0.9;
    }
    if (floorMaterial) {
      floorMaterial.color.copy(bgColor);
    }
    if (gridMaterial) {
      gridMaterial.color.setHex(themeContext.name === 'dark' ? 0x1e293b : 0xcbd5e1);
    }
  }, [themeContext]);

  const scrollToSection = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewCertificate = () => {
    scrollToSection('#experience');
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('open-nit-certificate'));
    }, 450);
  };

  const activeBuild = FEATURED_BUILDS[selectedBuildIdx] || FEATURED_BUILDS[0];

  const renderActiveHudBody = () => {
    const baseItem = itemsMap[activeKey] || itemsMap.default || {};

    if (activeKey === 'laptop') {
      return (
        <InfoContent>
          <TitleRow>
            <CardIcon>{baseItem.icon || '💻'}</CardIcon>
            <CardTitle>{baseItem.title || 'Full-Stack MERN'}</CardTitle>
          </TitleRow>
          <HighlightStrip>Core Stack &amp; Real-Time Engineering Focus</HighlightStrip>
          <CardDesc>
            Architecting low-latency P2P media tools and role-based e-commerce platforms across
            the modern JavaScript stack.
          </CardDesc>
          <StackPillsRow>
            {CORE_STACK.map((tech) => (
              <StackPill key={tech}>{tech}</StackPill>
            ))}
          </StackPillsRow>
          <ActionCtaRow>
            <HudCtaLink
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub size={14} />
              <span>View GitHub Profile</span>
              <FiArrowUpRight size={14} />
            </HudCtaLink>
          </ActionCtaRow>
        </InfoContent>
      );
    }

    if (activeKey === 'monitor') {
      return (
        <InfoContent>
          <TitleRow>
            <CardIcon>{baseItem.icon || '🎓'}</CardIcon>
            <CardTitle>Featured Builds</CardTitle>
          </TitleRow>
          <HighlightStrip>Production Deployments on Vercel</HighlightStrip>
          <BuildSwitcherBox>
            <BuildTabs role="tablist" aria-label="Featured build preview">
              {FEATURED_BUILDS.map((build, idx) => (
                <BuildTabBtn
                  key={build.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedBuildIdx === idx}
                  $active={selectedBuildIdx === idx}
                  onClick={() => setSelectedBuildIdx(idx)}
                >
                  {build.name}
                </BuildTabBtn>
              ))}
            </BuildTabs>
            <BuildMetaText>
              <strong>{activeBuild.tag}</strong> — {activeBuild.summary}
            </BuildMetaText>
          </BuildSwitcherBox>
          <ActionCtaRow>
            <HudCtaLink
              href={activeBuild.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Launch Live Demo</span>
              <FiArrowUpRight size={14} />
            </HudCtaLink>
          </ActionCtaRow>
        </InfoContent>
      );
    }

    if (activeKey === 'coffee') {
      return (
        <InfoContent>
          <TitleRow>
            <CardIcon>{baseItem.icon || '☕'}</CardIcon>
            <CardTitle>{baseItem.title || 'Real-Time & AI Craft'}</CardTitle>
          </TitleRow>
          <HighlightStrip>Clean REST APIs • Real-Time Architecture • 2 AM Debugging</HighlightStrip>
          <CardDesc>
            Obsessed with predictable API contracts, idempotent webhook flows, MongoDB aggregation
            pipelines, and tracing WebRTC ICE edge cases until latency drops below 150ms.
          </CardDesc>
          <ActionCtaRow>
            <HudCtaBtn type="button" onClick={() => scrollToSection('#contact')}>
              <span>Let&apos;s Connect</span>
              <FiArrowDown size={14} />
            </HudCtaBtn>
          </ActionCtaRow>
        </InfoContent>
      );
    }

    if (activeKey === 'trophy') {
      return (
        <InfoContent>
          <TitleRow>
            <CardIcon>{baseItem.icon || '🏆'}</CardIcon>
            <CardTitle>{baseItem.title || 'NIT Jamshedpur Intern ’26'}</CardTitle>
          </TitleRow>
          <HighlightStrip>7.68 CGPA (7.80 Sem VI SGPA) • B.Tech CSE @ GGV</HighlightStrip>
          <CardDesc>
            Completed Summer Internship at Dept. of CSE, NIT Jamshedpur (June–July 2026) under Dr.
            Dinesh Kumar on Blockchain-based Access Control for Healthcare EHR.
          </CardDesc>
          <ActionCtaRow>
            <HudCtaBtn type="button" onClick={handleViewCertificate}>
              <FiAward size={14} />
              <span>View NIT Certificate</span>
            </HudCtaBtn>
          </ActionCtaRow>
        </InfoContent>
      );
    }

    return (
      <InfoContent>
        <TitleRow>
          <CardIcon>{baseItem.icon || '🚀'}</CardIcon>
          <CardTitle>{baseItem.title || 'Command Center'}</CardTitle>
        </TitleRow>
        <HighlightStrip>
          B.Tech CSE &apos;27 • NIT Jamshedpur Intern • 3 Production-Grade Systems
        </HighlightStrip>
        <CardDesc>
          Full-Stack MERN &amp; Real-Time Systems Engineer shipping end-to-end applications — from
          Socket.io / WebRTC AI platforms to Razorpay e-commerce and Hyperledger EHR research.
        </CardDesc>
        <ActionCtaRow>
          <HudCtaBtn type="button" onClick={() => scrollToSection('#projects')}>
            <span>Jump to Projects</span>
            <FiArrowDown size={14} />
          </HudCtaBtn>
        </ActionCtaRow>
      </InfoContent>
    );
  };

  return (
    <AboutSection id="about" ref={sectionRef} $isRTL={isRTL}>
      <CanvasContainer ref={mountRef} />
      {!isCanvasReady && (
        <CanvasSkeleton aria-hidden="true">
          <SkeletonPill>Initializing 3D Command Center...</SkeletonPill>
        </CanvasSkeleton>
      )}

      <UILayer>
        <HeaderBox>
          <HeaderTopRow>
            <Badge>{t('about.badge')}</Badge>
            <TldrToggleBtn
              type="button"
              $open={tldrOpen}
              aria-expanded={tldrOpen}
              onClick={() => setTldrOpen((prev) => !prev)}
            >
              <FiZap size={12} />
              <span>Recruiter TL;DR</span>
              {tldrOpen ? <FiChevronUp size={13} /> : <FiChevronDown size={13} />}
            </TldrToggleBtn>
          </HeaderTopRow>

          {tldrOpen && (
            <TldrDrawer aria-label="Recruiter TL;DR summary">
              <TldrAvailability>
                Open to Full-Stack / Frontend Internships &amp; Full-Time Roles • React, Next.js,
                Node.js, MongoDB, WebRTC, Socket.io
              </TldrAvailability>
              <TldrActionsRow>
                <TldrLink
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  $primary
                >
                  <FiFileText size={12} />
                  <span>Resume PDF</span>
                </TldrLink>
                <TldrLink
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub size={12} />
                  <span>GitHub</span>
                </TldrLink>
                <TldrLink
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiLinkedin size={12} />
                  <span>LinkedIn</span>
                </TldrLink>
                <TldrLink
                  href="https://talk-sphere-pi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>TalkSphere</span>
                  <FiArrowUpRight size={11} />
                </TldrLink>
                <TldrLink
                  href="https://beauty-glam-five.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Glam-Beauty</span>
                  <FiArrowUpRight size={11} />
                </TldrLink>
              </TldrActionsRow>
            </TldrDrawer>
          )}

          {renderActiveHudBody()}

          <QuickSelectRow aria-label="Desk items">
            {DESK_ITEMS.map((key) => {
              const item = itemsMap[key];
              if (!item) return null;
              return (
                <QuickSelectBtn
                  key={key}
                  type="button"
                  $active={activeKey === key}
                  onClick={() => handleSelectItem(key, 'pill')}
                >
                  <span>{item.icon}</span>
                  <span>{key === 'default' ? 'Overview' : key}</span>
                </QuickSelectBtn>
              );
            })}
            <KeyboardHint aria-hidden="true">← / → to explore</KeyboardHint>
          </QuickSelectRow>
        </HeaderBox>

        <BottomBar>
          <MetricsRow>
            {metrics.map((m) => (
              <MetricItem key={m.label}>
                <MetricVal>{m.value}</MetricVal>
                <MetricLbl>{m.label}</MetricLbl>
              </MetricItem>
            ))}
          </MetricsRow>
          <ResumeBtn href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FiFileText />
            <span>{t('about.downloadCv')}</span>
          </ResumeBtn>
        </BottomBar>
      </UILayer>
    </AboutSection>
  );
}
