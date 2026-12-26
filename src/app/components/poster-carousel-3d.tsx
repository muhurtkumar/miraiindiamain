import { useEffect, useRef } from "react";
import * as THREE from "three";

interface PosterCarousel3DProps {
  images: string[];
  autoScroll?: boolean;
}

export function PosterCarousel3D({ images, autoScroll = true }: PosterCarousel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    scene?: THREE.Scene;
    renderer?: THREE.WebGLRenderer;
    camera?: THREE.PerspectiveCamera;
    assetGroup?: THREE.Group;
    posterCollection?: THREE.Group[];
    assetGroupY?: number;
    scrollStatus?: boolean;
    frameCount?: number;
    disableAnimate?: boolean;
  }>({});

  useEffect(() => {
    if (!containerRef.current) return;

    const posterSize = {
      h: 40,
      w: 27,
      padding: 2,
      cols: 11,
      rows: 10,
    };

    const isMobile = window.innerWidth <= 768;
    const canvasSize = {
      h: isMobile ? 380 : window.innerWidth * 414 / 1075,
      w: window.innerWidth,
    };

    // Scene setup
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvasSize.w, canvasSize.h);
    containerRef.current.appendChild(renderer.domElement);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      isMobile ? 82 : 75,
      canvasSize.w / canvasSize.h * 0.5,
      0.01,
      1000
    );
    camera.rotation.x = isMobile ? 0.58 : 0.6;
    camera.position.z = isMobile ? 140 : 100;
    camera.position.y = posterSize.h * (isMobile ? 1.3 : 1.5);

    // Lighting
    const spotLight = new THREE.PointLight(0xffffff, 2500, 500);
    spotLight.position.set(0, posterSize.h * 1.5, 50);
    scene.add(spotLight);

    // Poster shape
    const posterShape = new THREE.Shape();
    roundedRect(posterShape, 0, 0, posterSize.w, posterSize.h, 3);
    const posterGeometry = new THREE.ShapeGeometry(posterShape);

    // Asset group
    const startingY = -posterSize.h - posterSize.padding;
    const assetGroup = new THREE.Group();
    assetGroup.position.y = startingY;
    assetGroup.position.x = -((posterSize.w * posterSize.cols) + (posterSize.padding * (posterSize.cols - 1))) / 2;
    scene.add(assetGroup);

    const posterCollection: THREE.Group[] = [];
    let assetGroupY = startingY;
    let scrollStatus = false;
    let frameCount = 1;
    let waitForIt: NodeJS.Timeout;

    // Render posters
    const textureLoader = new THREE.TextureLoader();
    let x = 0;
    let y = 0;
    let rowGroup: THREE.Group;

    // Repeat images to fill grid
    const totalPosters = posterSize.cols * posterSize.rows;
    const repeatedImages = [];
    while (repeatedImages.length < totalPosters) {
      repeatedImages.push(...images);
    }
    const posterImages = repeatedImages.slice(0, totalPosters);

    posterImages.forEach((imageUrl, i) => {
      if (i % posterSize.cols === 0) {
        y += posterSize.h + posterSize.padding;
        x = 0;
        rowGroup = new THREE.Group();
        rowGroup.position.y = y;
        assetGroup.add(rowGroup);
        posterCollection.push(rowGroup);
      } else {
        x += posterSize.w + posterSize.padding;
      }

      const posterTexture = textureLoader.load(imageUrl);
      posterTexture.colorSpace = THREE.SRGBColorSpace;
      posterTexture.wrapS = posterTexture.wrapT = THREE.RepeatWrapping;
      posterTexture.repeat.set(0.037, 0.025);

      const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: posterTexture,
      });

      const poster = new THREE.Mesh(posterGeometry, material);
      poster.position.x = x;
      rowGroup!.add(poster);
    });

    // Animation
    function animate() {
      if (frameCount % 3 === 0) {
        if (!scrollStatus && autoScroll && !sceneRef.current.disableAnimate) {
          scrollPosters(0.3);
        }
        frameCount = 1;
        assetGroup.position.y = assetGroupY;
        renderer.render(scene, camera);
      } else {
        frameCount++;
      }
      requestAnimationFrame(animate);
    }

    function scrollPosters(moveY = 0.1) {
      if (assetGroup.position.y >= 0) {
        loopPosters();
        assetGroupY = startingY;
      } else {
        assetGroupY += moveY;
      }
    }

    function loopPosters() {
      if (posterCollection.length) {
        const lastY = (posterSize.h * posterCollection.length) + (posterSize.padding * (posterCollection.length - 1));
        for (let i = 0; i < posterCollection.length; i++) {
          const row = posterCollection[i];
          if (row.position.y >= lastY) {
            row.position.y = -startingY;
          } else {
            row.position.y += -startingY;
          }
        }
      }
    }

    // Mouse wheel handler
    const handleWheel = (e: WheelEvent) => {
      clearTimeout(waitForIt);
      scrollStatus = true;
      scrollPosters(Math.abs(e.deltaY) * 0.05);
      waitForIt = setTimeout(() => {
        scrollStatus = false;
      }, 50);
    };

    document.addEventListener("wheel", handleWheel);

    // Store refs
    sceneRef.current = {
      scene,
      renderer,
      camera,
      assetGroup,
      posterCollection,
      assetGroupY,
      scrollStatus,
      frameCount,
      disableAnimate: false,
    };

    animate();

    // Cleanup
    return () => {
      document.removeEventListener("wheel", handleWheel);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [images, autoScroll]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "auto",
        overflow: "hidden",
      }}
    />
  );
}

function roundedRect(
  ctx: THREE.Shape,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.moveTo(x, y + radius);
  ctx.lineTo(x, y + height - radius);
  ctx.quadraticCurveTo(x, y + height, x + radius, y + height);
  ctx.lineTo(x + width - radius, y + height);
  ctx.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
  ctx.lineTo(x + width, y + radius);
  ctx.quadraticCurveTo(x + width, y, x + width - radius, y);
  ctx.lineTo(x + radius, y);
  ctx.quadraticCurveTo(x, y, x, y + radius);
}
