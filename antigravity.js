/**
 * antigravity.js
 * A lightweight, cute, and responsive 2D physics engine for HTML elements.
 * Supports drag-to-throw, wall collisions, elastic bounces, gravity/antigravity,
 * and target attraction (magnetic snapping).
 */
class AntiGravity {
  constructor(container) {
    this.container = container;
    this.elements = [];
    this.targets = [];
    this.globalGravity = 0.4;
    this.running = false;
    this.animationFrameId = null;

    // Boundary dimensions
    this.width = this.container.clientWidth;
    this.height = this.container.clientHeight;

    // Handle resizing
    window.addEventListener('resize', () => this.resize());
    this.resize();
  }

  resize() {
    this.width = this.container.clientWidth;
    this.height = this.container.clientHeight;
    // Keep elements within new boundaries
    this.elements.forEach(item => {
      this.constrainToBoundaries(item);
    });
  }

  addElement(el, options = {}) {
    // Remove if already added to prevent duplicates
    this.removeElement(el);

    // Initial position matching DOM layout or randomly in container
    const rect = el.getBoundingClientRect();
    const parentRect = this.container.getBoundingClientRect();

    let x = rect.left - parentRect.left;
    let y = rect.top - parentRect.top;
    let w = rect.width || 60;
    let h = rect.height || 60;

    // Move the element to be a direct child of the container to ensure absolute coordinate space is correct
    if (el.parentElement !== this.container) {
      this.container.appendChild(el);
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
    }

    // Default options
    const physicsItem = {
      element: el,
      x: x || Math.random() * (this.width - w),
      y: y || Math.random() * (this.height - h),
      vx: options.vx || 0,
      vy: options.vy || 0,
      width: w,
      height: h,
      mass: options.mass || 1,
      bounce: options.bounce !== undefined ? options.bounce : 0.6,
      friction: options.friction !== undefined ? options.friction : 0.98,
      gravityMultiplier: options.gravityMultiplier !== undefined ? options.gravityMultiplier : 1.0,
      isDragging: false,
      floating: options.floating || false, // If true, gravity is negative or zero
      onDragStart: options.onDragStart || null,
      onDragEnd: options.onDragEnd || null,
      dragOffset: { x: 0, y: 0 },
      history: [] // Pointer history for velocity calculations
    };

    // Apply absolute positioning
    el.style.position = 'absolute';
    el.style.left = '0px';
    el.style.top = '0px';
    el.style.transform = `translate3d(${physicsItem.x}px, ${physicsItem.y}px, 0)`;

    // Event listener setup (Pointer events for mobile & desktop)
    const onPointerDown = (e) => {
      e.preventDefault();
      
      // Put dragged element on top
      el.style.zIndex = 1000;
      
      physicsItem.isDragging = true;
      physicsItem.vx = 0;
      physicsItem.vy = 0;
      physicsItem.history = [{ x: e.clientX, y: e.clientY, t: Date.now() }];

      const elRect = el.getBoundingClientRect();
      physicsItem.dragOffset.x = e.clientX - elRect.left;
      physicsItem.dragOffset.y = e.clientY - elRect.top;

      if (physicsItem.onDragStart) physicsItem.onDragStart(el);

      const onPointerMove = (moveEvt) => {
        if (!physicsItem.isDragging) return;
        const parentRect = this.container.getBoundingClientRect();
        
        let newX = moveEvt.clientX - parentRect.left - physicsItem.dragOffset.x;
        let newY = moveEvt.clientY - parentRect.top - physicsItem.dragOffset.y;

        physicsItem.x = newX;
        physicsItem.y = newY;
        
        // Track pointer history for velocity calculation
        physicsItem.history.push({ x: moveEvt.clientX, y: moveEvt.clientY, t: Date.now() });
        if (physicsItem.history.length > 5) physicsItem.history.shift();

        el.style.transform = `translate3d(${physicsItem.x}px, ${physicsItem.y}px, 0)`;
      };

      const onPointerUp = (upEvt) => {
        physicsItem.isDragging = false;
        el.style.zIndex = '';

        // Calculate velocity from history
        if (physicsItem.history.length >= 2) {
          const first = physicsItem.history[0];
          const last = physicsItem.history[physicsItem.history.length - 1];
          const dt = (last.t - first.t) || 1;
          physicsItem.vx = ((last.x - first.x) / dt) * 16.66; // scaling to px per frame (~60fps)
          physicsItem.vy = ((last.y - first.y) / dt) * 16.66;

          // Cap velocity to avoid crazy warping
          const maxVel = 25;
          const speed = Math.hypot(physicsItem.vx, physicsItem.vy);
          if (speed > maxVel) {
            physicsItem.vx = (physicsItem.vx / speed) * maxVel;
            physicsItem.vy = (physicsItem.vy / speed) * maxVel;
          }
        }

        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);

        if (physicsItem.onDragEnd) physicsItem.onDragEnd(el, physicsItem.x, physicsItem.y);
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
    };

    el.addEventListener('pointerdown', onPointerDown);
    physicsItem._downHandler = onPointerDown;

    this.elements.push(physicsItem);
    this.constrainToBoundaries(physicsItem);
    return physicsItem;
  }

  removeElement(el) {
    const idx = this.elements.findIndex(item => item.element === el);
    if (idx !== -1) {
      const item = this.elements[idx];
      el.removeEventListener('pointerdown', item._downHandler);
      this.elements.splice(idx, 1);
    }
  }

  clear() {
    this.elements.forEach(item => {
      item.element.removeEventListener('pointerdown', item._downHandler);
    });
    this.elements = [];
    this.targets = [];
  }

  addTarget(selector, options = {}) {
    const el = typeof selector === 'string' ? this.container.querySelector(selector) : selector;
    if (!el) return;

    this.targets.push({
      element: el,
      onCapture: options.onCapture || null,
      radius: options.radius || 100,
      strength: options.strength || 0.15, // attraction force multiplier
      active: options.active !== undefined ? options.active : true
    });
  }

  setTargetActive(selector, active) {
    const el = typeof selector === 'string' ? this.container.querySelector(selector) : selector;
    const target = this.targets.find(t => t.element === el);
    if (target) {
      target.active = active;
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.update();
      this.animationFrameId = requestAnimationFrame(loop);
    };
    this.animationFrameId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  update() {
    const parentRect = this.container.getBoundingClientRect();

    this.elements.forEach(item => {
      if (item.isDragging) return;

      // Apply Gravity/Floating forces
      let grav = this.globalGravity * item.gravityMultiplier;
      if (item.floating) {
        grav = -0.15; // Soft antigravity float upwards
      }

      item.vy += grav;
      
      // Apply friction
      item.vx *= item.friction;
      item.vy *= item.friction;

      // Snapping attraction to active targets
      this.targets.forEach(target => {
        if (!target.active) return;
        const targetRect = target.element.getBoundingClientRect();
        
        // Calculate center of element and target
        const elCenterX = item.x + item.width / 2;
        const elCenterY = item.y + item.height / 2;
        const targetCenterX = targetRect.left - parentRect.left + targetRect.width / 2;
        const targetCenterY = targetRect.top - parentRect.top + targetRect.height / 2;

        const dx = targetCenterX - elCenterX;
        const dy = targetCenterY - elCenterY;
        const dist = Math.hypot(dx, dy);

        if (dist < target.radius) {
          // Attract element
          item.vx += dx * target.strength * 0.1;
          item.vy += dy * target.strength * 0.1;

          // If very close, trigger capture callback
          if (dist < 30 && target.onCapture) {
            target.onCapture(item.element);
          }
        }
      });

      // Update positions
      item.x += item.vx;
      item.y += item.vy;

      // Handle boundary collisions
      this.constrainToBoundaries(item);

      // Render
      item.element.style.transform = `translate3d(${item.x}px, ${item.y}px, 0)`;
    });
  }

  constrainToBoundaries(item) {
    const containerWidth = this.width;
    const containerHeight = this.height;

    // Bounds check
    if (item.x < 0) {
      item.x = 0;
      item.vx = -item.vx * item.bounce;
    } else if (item.x + item.width > containerWidth) {
      item.x = containerWidth - item.width;
      item.vx = -item.vx * item.bounce;
    }

    if (item.y < 0) {
      item.y = 0;
      item.vy = -item.vy * item.bounce;
    } else if (item.y + item.height > containerHeight) {
      item.y = containerHeight - item.height;
      item.vy = -item.vy * item.bounce;
    }
  }
}

// Export to window
window.AntiGravity = AntiGravity;
