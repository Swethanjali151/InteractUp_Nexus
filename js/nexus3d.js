/* ==========================================================================
   InteractUp Nexus — Interactive 3D Neural Constellation Stage
   Uses Three.js when available, with a smooth 2D Canvas fallback.
   ========================================================================== */

export class NexusStage {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.scrollProgress = 0;
    this.accentHex = 0x3b82f6;
    this.secondaryHex = 0xf59e0b;
    this.frameId = null;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.bindPointer();

    if (window.THREE) {
      this.initThree();
    } else {
      this.initFallback2D();
    }
  }

  bindPointer() {
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      this.mouse.targetX = nx;
      this.mouse.targetY = ny;
    });

    window.addEventListener('scroll', () => {
      const heroH = window.innerHeight || 800;
      this.scrollProgress = Math.min(1.5, window.scrollY / heroH);
    });
  }

  setAccent(colorNumber) {
    this.accentHex = colorNumber;
    if (this.wireMat) {
      this.wireMat.color.setHex(colorNumber);
    }
    if (this.coreMat) {
      this.coreMat.color.setHex(colorNumber);
    }
    if (this.pointsMat) {
      this.pointsMat.color.setHex(colorNumber);
    }
  }

  initThree() {
    const THREE = window.THREE;
    const width = this.canvas.parentElement.clientWidth;
    const height = this.canvas.parentElement.clientHeight;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 12.5);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.group = new THREE.Group();
    this.group.position.set(2.9, 0.2, 0);
    this.scene.add(this.group);

    // Outer geodesic wireframe (represents 45+ interconnected campus chapters)
    const icoGeo = new THREE.IcosahedronGeometry(3.25, 2);
    this.wireMat = new THREE.MeshBasicMaterial({
      color: this.accentHex,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });
    this.wireMesh = new THREE.Mesh(icoGeo, this.wireMat);
    this.group.add(this.wireMesh);

    // Inner glowing energy core
    const coreGeo = new THREE.IcosahedronGeometry(1.45, 1);
    this.coreMat = new THREE.MeshBasicMaterial({
      color: this.accentHex,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    this.coreMesh = new THREE.Mesh(coreGeo, this.coreMat);
    this.group.add(this.coreMesh);

    // Orbital ring 1 & 2
    const ringGeo1 = new THREE.TorusGeometry(4.25, 0.018, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.4
    });
    this.ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    this.ring1.rotation.x = Math.PI * 0.36;
    this.ring1.rotation.y = Math.PI * 0.12;
    this.group.add(this.ring1);

    const ringGeo2 = new THREE.TorusGeometry(4.85, 0.014, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.28
    });
    this.ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    this.ring2.rotation.x = -Math.PI * 0.28;
    this.ring2.rotation.z = Math.PI * 0.22;
    this.group.add(this.ring2);

    // Particle constellation (represents 6,000+ community members)
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }

    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.pointsMat = new THREE.PointsMaterial({
      color: this.accentHex,
      size: 0.075,
      transparent: true,
      opacity: 0.78
    });
    this.particles = new THREE.Points(ptGeo, this.pointsMat);
    this.group.add(this.particles);

    const handleResize = () => {
      if (!this.canvas.parentElement) return;
      const w = this.canvas.parentElement.clientWidth;
      const h = this.canvas.parentElement.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.group.position.x = w < 1024 ? 0 : 2.9;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const animate = () => {
      this.frameId = requestAnimationFrame(animate);
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

      const speed = this.reducedMotion ? 0.0004 : 0.0022;
      this.wireMesh.rotation.y += speed;
      this.wireMesh.rotation.x += speed * 0.45;
      this.coreMesh.rotation.y -= speed * 1.4;
      this.particles.rotation.y += speed * 0.7;
      this.ring1.rotation.z += speed * 0.9;
      this.ring2.rotation.z -= speed * 0.7;

      this.group.rotation.y = this.mouse.x * 0.35 + this.scrollProgress * 0.8;
      this.group.rotation.x = -this.mouse.y * 0.22 + this.scrollProgress * 0.3;
      this.group.position.y = 0.2 - this.scrollProgress * 1.4;

      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  initFallback2D() {
    const ctx = this.canvas.getContext('2d');
    const nodes = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0008,
      vy: (Math.random() - 0.5) * 0.0008
    }));

    const resize = () => {
      this.canvas.width = this.canvas.parentElement.clientWidth;
      this.canvas.height = this.canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      this.frameId = requestAnimationFrame(draw);
      const { width: w, height: h } = this.canvas;
      ctx.clearRect(0, 0, w, h);

      const hex = '#' + this.accentHex.toString(16).padStart(6, '0');
      nodes.forEach((n) => {
        n.x = (n.x + n.vx + 1) % 1;
        n.y = (n.y + n.vy + 1) % 1;
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * w;
          const dy = (nodes[i].y - nodes[j].y) * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            ctx.strokeStyle = hex;
            ctx.globalAlpha = (1 - dist / 170) * 0.24;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x * w, nodes[i].y * h);
            ctx.lineTo(nodes[j].x * w, nodes[j].y * h);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = hex;
        ctx.beginPath();
        ctx.arc(nodes[i].x * w, nodes[i].y * h, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    draw();
  }
}
