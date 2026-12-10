'use client';
import { useRef, useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import * as THREE from 'three';
import { useLanguage } from '@/context/LanguageContext';
import useIsMobile from '@/lib/useIsMobile';
import { profile } from '@/data/profile';
import { FiFileText } from 'react-icons/fi';

const AboutSection = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  min-height: 680px;
  background-color: transparent;
  overflow: hidden;
  font-family: ${({ theme }) => theme.fonts.body};

  @media (min-width: 769px) {
    min-height: 760px;
    touch-action: none;
  }
`;

const CanvasContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
`;

const UILayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 10;
  pointer-events: none;
  padding: 4.75rem 1rem 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;

  @media (min-width: 640px) {
    padding: 5.5rem 1.5rem 1.5rem;
  }

  @media (min-width: 768px) {
    padding: 6rem 2.5rem 2rem;
  }
`;

const HeaderBox = styled.header`
  max-width: 38rem;
  width: 100%;
  pointer-events: auto;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 1rem 1.15rem;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: 640px) {
    padding: 1.25rem 1.5rem;
  }
`;

const QuickSelectRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.85rem;
`;

const QuickSelectBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.65rem;
  border-radius: ${({ theme }) => theme.radii.full};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 600;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.border)};
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.accent}22` : theme.colors.bgSecondary};
  color: ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.textSecondary)};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Badge = styled.div`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  margin-bottom: 0.75rem;
  border-radius: 9999px;
  background-color: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(16, 185, 129, 0.1)'};
  border: 1px solid ${({ theme }) => theme.colors.accent}44;
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.72rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const InfoContent = styled.div`
  transition: opacity 0.25s ease-in-out, transform 0.25s ease-out;

  &.fade-out {
    opacity: 0;
    transform: translateY(8px);
  }
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.45rem;
`;

const CardIcon = styled.span`
  font-size: 1.75rem;
`;

const CardTitle = styled.h2`
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.025em;
  margin: 0;
`;

const CardDesc = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.92rem;
  line-height: 1.6;
  margin: 0;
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

export default function About() {
  const { t, isRTL } = useLanguage();
  const themeContext = useTheme();
  const isMobile = useIsMobile();
  const mountRef = useRef(null);
  const [activeKey, setActiveKey] = useState('default');
  const [isFading, setIsFading] = useState(false);
  const sceneElementsRef = useRef({});
  const activeKeyRef = useRef('default');

  const itemsMap = t('about.items') || {};
  const hoveredData = itemsMap[activeKey] || itemsMap.default || {
    title: 'Command Center',
    desc: profile.bio.lead,
    icon: '🚀',
  };
  const metrics = Array.isArray(t('about.metrics')) ? t('about.metrics') : profile.metrics;

  const handleUpdateUI = (dataKey) => {
    const nextKey = itemsMap[dataKey] ? dataKey : 'default';
    if (activeKeyRef.current === nextKey) return;
    activeKeyRef.current = nextKey;
    setIsFading(true);
    setTimeout(() => {
      setActiveKey(nextKey);
      setIsFading(false);
    }, 140);
  };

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
    camera.lookAt(0, 1, 0);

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
          handleUpdateUI(hoveredGroup.userData.id);
        }
      } else if (hoveredGroup) {
        hoveredGroup = null;
        document.body.style.cursor = 'default';
        handleUpdateUI('default');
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

      interactables.forEach((group) => {
        const isHovered = group === hoveredGroup;
        const targetScale = isHovered ? group.userData.hoverScale : 1.0;
        const floatOffset = reducedMotion ? 0 : Math.sin(time * 2 + group.position.x) * 0.05;
        const targetY = group.userData.originalY + (isHovered ? 0.3 : 0) + floatOffset;

        group.position.y += (targetY - group.position.y) * 10 * delta;
        group.scale.x += (targetScale - group.scale.x) * 10 * delta;
        group.scale.y += (targetScale - group.scale.y) * 10 * delta;
        group.scale.z += (targetScale - group.scale.z) * 10 * delta;

        group.traverse((child) => {
          if (child.isMesh && child.material.emissive) {
            if (child.material.userData && child.material.userData.isGlow) return;
            const currentEmissive = child.material.emissive.getHex();
            const targetEmissive = isHovered ? 0x222222 : 0x000000;
            if (currentEmissive !== targetEmissive) {
              child.material.emissive.setHex(targetEmissive);
            }
          }
        });
      });

      if (!reducedMotion) {
        const targetAngle = baseAngle + pointer.x * 0.5;
        const targetHeight = baseHeight - pointer.y * 3;
        const targetX = Math.sin(targetAngle) * baseRadius;
        const targetZ = Math.cos(targetAngle) * baseRadius;
        camera.position.x += (targetX - camera.position.x) * 3 * delta;
        camera.position.y += (targetHeight - camera.position.y) * 3 * delta;
        camera.position.z += (targetZ - camera.position.z) * 3 * delta;
      }

      camera.lookAt(0, 1, 0);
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

  return (
    <AboutSection id="about" $isRTL={isRTL}>
      <CanvasContainer ref={mountRef} />
      <UILayer>
        <HeaderBox>
          <Badge>{t('about.badge')}</Badge>
          <InfoContent className={isFading ? 'fade-out' : ''}>
            <TitleRow>
              <CardIcon>{hoveredData.icon}</CardIcon>
              <CardTitle>{hoveredData.title}</CardTitle>
            </TitleRow>
            <CardDesc>{hoveredData.desc}</CardDesc>
          </InfoContent>
          <QuickSelectRow aria-label="Desk items">
            {['default', 'laptop', 'monitor', 'coffee', 'trophy'].map((key) => {
              const item = itemsMap[key];
              if (!item) return null;
              return (
                <QuickSelectBtn
                  key={key}
                  type="button"
                  $active={activeKey === key}
                  onClick={() => handleUpdateUI(key)}
                >
                  <span>{item.icon}</span>
                  <span>{key === 'default' ? 'Overview' : key}</span>
                </QuickSelectBtn>
              );
            })}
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
