'use client';

import { useRef, useEffect } from 'react';
import styled from 'styled-components';
import * as THREE from 'three';
import { profile } from '@/data/profile';

const CAMERA_TARGETS = {
  laptop: { look: [-2.1, 0.7, 0.8], angleOffset: -0.18 },
  monitor: { look: [0, 1.5, -0.8], angleOffset: 0 },
  coffee: { look: [2.1, 0.5, 0.9], angleOffset: 0.16 },
  trophy: { look: [2.7, 0.95, -0.5], angleOffset: 0.22 },
};

const CanvasContainer = styled.div`
  position: relative;
  width: 100%;
  height: 52svh;
  min-height: 300px;
  z-index: 1;
  touch-action: pan-y;
  flex-shrink: 0;

  @media (min-width: 640px) {
    position: absolute;
    inset: 0;
    height: 100%;
    min-height: 0;
  }

  @media (min-width: 1025px) {
    touch-action: none;
  }
`;

function getResponsiveRig(width, height) {
  const aspect = width / Math.max(1, height);
  if (width < 640) {
    return {
      fov: 48,
      distanceScale: 1.48,
      deskScale: 0.76,
      overviewLook: [0, 0.95, 0],
      baseHeight: 11.5,
    };
  }
  if (width <= 1024) {
    return {
      fov: aspect < 1 ? 45 : 40,
      distanceScale: 1.15,
      deskScale: 0.85,
      overviewLook: [-0.4, 1.45, 0],
      baseHeight: 10.2,
    };
  }
  return {
    fov: 35,
    distanceScale: 1.0,
    deskScale: 1.0,
    // Look slightly left & up so the 3D desk sits lower-right, leaving top-left clear for editorial text
    overviewLook: [-1.35, 1.75, 0],
    baseHeight: 9.4,
  };
}

export default function DeskCanvas3D({
  isMobile,
  themeContext,
  activeKeyRef,
  selectionSourceRef,
  onSelectItem,
  onReady,
}) {
  const mountRef = useRef(null);
  const sceneElementsRef = useRef({});

  useEffect(() => {
    if (!mountRef.current || isMobile === undefined) return;

    const initialThemeName = themeContext?.name || 'dark';
    const initialBgColor = themeContext?.colors?.bg || '#0A0A1A';

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = Math.max(1, container.clientHeight);
    const initialDensity = initialThemeName === 'dark' ? 0.025 : 0.012;
    const aspect = width / height;

    let rig = getResponsiveRig(width, height);
    let baseRadius = Math.sqrt(12 * 12 + 15 * 15) * rig.distanceScale;
    const baseAngle = Math.atan2(12, 15);

    const camera = new THREE.PerspectiveCamera(rig.fov, aspect, 0.1, 100);
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(initialBgColor, initialDensity);

    camera.position.set(12 * rig.distanceScale, rig.baseHeight, 15 * rig.distanceScale);
    const currentLookAt = new THREE.Vector3(...rig.overviewLook);
    const targetLookAt = new THREE.Vector3(...rig.overviewLook);
    camera.lookAt(currentLookAt);

    const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfff4e6, 1.25);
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

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.45);
    fillLight.position.set(-5, 5, -5);
    scene.add(fillLight);

    const monitorLight = new THREE.PointLight(0x10b981, 1.2, 8);
    monitorLight.position.set(0, 3, 1.2);
    scene.add(monitorLight);

    const interactables = [];
    const textureLoader = new THREE.TextureLoader();
    const photoTexture = textureLoader.load(profile.avatar, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      renderer.render(scene, camera);
    });

    const mats = {
      wood: new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.8 }),
      silver: new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 0.5, roughness: 0.4 }),
      darkSilver: new THREE.MeshStandardMaterial({ color: 0x808080, metalness: 0.6, roughness: 0.5 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.7 }),
      screen: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.2 }),
      photoScreen: new THREE.MeshStandardMaterial({
        map: photoTexture,
        roughness: 0.3,
        emissive: 0x181818,
      }),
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

    // Root desk group allows clean responsive scaling across mobile, tablet, and desktop
    const deskRoot = new THREE.Group();
    deskRoot.scale.setScalar(rig.deskScale);
    scene.add(deskRoot);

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
    deskRoot.add(deskGroup);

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
    laptop.userData = { id: 'laptop', originalY: 0, hoverScale: 1.07 };
    deskRoot.add(laptop);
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
    monitor.userData = { id: 'monitor', originalY: 0, hoverScale: 1.04 };
    deskRoot.add(monitor);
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
    coffee.userData = { id: 'coffee', originalY: 0, hoverScale: 1.12 };
    deskRoot.add(coffee);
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
    trophy.userData = { id: 'trophy', originalY: 0, hoverScale: 1.12 };
    deskRoot.add(trophy);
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
    deskRoot.add(plant);

    renderer.render(scene, camera);
    onReady?.();

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredGroup = null;

    function getHitObject() {
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(interactables, true);
      if (intersects.length === 0) return null;
      let object = intersects[0].object;
      while (object && !object.userData.id) {
        object = object.parent;
      }
      return object || null;
    }

    function updatePointerFromEvent(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      let clientX = event.clientX;
      let clientY = event.clientY;
      if (event.touches && event.touches.length > 0) {
        clientX = event.touches[0].clientX;
        clientY = event.touches[0].clientY;
      }
      if (clientX === undefined || clientY === undefined) return;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    }

    function onPointerMove(event) {
      if (event.pointerType === 'touch') return;
      updatePointerFromEvent(event);
      const hit = getHitObject();

      if (hit && hoveredGroup !== hit) {
        hoveredGroup = hit;
        document.body.style.cursor = 'pointer';
        if (selectionSourceRef.current !== 'click') {
          onSelectItem(hit.userData.id, 'hover');
        }
      } else if (!hit && hoveredGroup) {
        hoveredGroup = null;
        document.body.style.cursor = 'default';
        if (selectionSourceRef.current === 'hover') {
          onSelectItem('default', 'hover');
        }
      }
    }

    function onCanvasClick(event) {
      updatePointerFromEvent(event);
      const hit = getHitObject();
      if (hit) {
        hoveredGroup = hit;
        onSelectItem(hit.userData.id, 'click');
      } else if (activeKeyRef.current !== 'default') {
        hoveredGroup = null;
        onSelectItem('default', 'hover');
      }
    }

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('click', onCanvasClick);

    const clock = new THREE.Clock();
    let animationFrameId = null;
    let isVisible = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animate() {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }

      animationFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const time = clock.getElapsedTime();
      const objLerp = 1 - Math.exp(-14 * delta);
      const camLerp = 1 - Math.exp(-10 * delta);

      const focusedId =
        activeKeyRef.current !== 'default'
          ? activeKeyRef.current
          : hoveredGroup?.userData?.id || null;

      interactables.forEach((group) => {
        const isFocused = group.userData.id === focusedId;
        const targetScale = isFocused ? group.userData.hoverScale : 1.0;
        const floatOffset = reducedMotion ? 0 : Math.sin(time * 2 + group.position.x) * 0.05;
        const targetY = group.userData.originalY + (isFocused ? 0.28 : 0) + floatOffset;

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

      const focusedTarget = CAMERA_TARGETS[activeKeyRef.current];
      if (focusedTarget) {
        const s = rig.deskScale;
        targetLookAt.set(
          focusedTarget.look[0] * s,
          focusedTarget.look[1] * s,
          focusedTarget.look[2] * s
        );
      } else {
        targetLookAt.set(...rig.overviewLook);
      }
      currentLookAt.lerp(targetLookAt, camLerp);

      if (!reducedMotion) {
        const angleOffset = focusedTarget ? focusedTarget.angleOffset : 0;
        const targetAngle = baseAngle + pointer.x * 0.35 + angleOffset;
        const targetHeight = rig.baseHeight - pointer.y * 2.0;
        const focusZoom = focusedTarget ? 0.88 : 1.0;
        const r = baseRadius * focusZoom;
        const targetX = Math.sin(targetAngle) * r;
        const targetZ = Math.cos(targetAngle) * r;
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
      rig = getResponsiveRig(w, h);
      baseRadius = Math.sqrt(12 * 12 + 15 * 15) * rig.distanceScale;
      deskRoot.scale.setScalar(rig.deskScale);
      camera.fov = rig.fov;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5));
      if (!isVisible) renderer.render(scene, camera);
    };

    window.addEventListener('resize', handleResize);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries[0].isIntersecting;
        isVisible = nextVisible;
        if (nextVisible && animationFrameId === null) {
          clock.getDelta();
          animate();
        } else if (!nextVisible && animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      visibilityObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('click', onCanvasClick);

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
      ambientLight.intensity = themeContext.name === 'dark' ? 0.7 : 0.88;
    }
    if (dirLight) {
      dirLight.intensity = themeContext.name === 'dark' ? 1.25 : 0.95;
    }
    if (floorMaterial) {
      floorMaterial.color.copy(bgColor);
    }
    if (gridMaterial) {
      gridMaterial.color.setHex(themeContext.name === 'dark' ? 0x1e293b : 0xcbd5e1);
    }
  }, [themeContext]);

  return <CanvasContainer ref={mountRef} />;
}
