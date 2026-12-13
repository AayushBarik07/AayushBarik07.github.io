import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import SkillBubble from './SkillBubble';
import { allSkillBubbles } from '../data/skillsData';

export default function SkillPhysicsCanvas() {
  const containerRef = useRef(null);
  const engineRef = useRef(null);
  const runnerRef = useRef(null);
  const bubbleRefs = useRef([]);
  const [hasRun, setHasRun] = useState(false);

  // We keep track of body-to-DOM mapping here
  const physicsObjectsRef = useRef([]);
  const resizeTimeout = useRef(null);

  // Initialize engine only once
  useEffect(() => {
    // 1. Create Engine
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.2 }
    });
    engineRef.current = engine;

    // 2. Create Runner
    const runner = Matter.Runner.create();
    runnerRef.current = runner;

    // We don't start the runner yet, wait for intersection
    return () => {
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
    };
  }, []);

  // Intersection Observer to trigger the drop
  useEffect(() => {
    if (hasRun) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        startSimulation();
        setHasRun(true);
      }
    }, { threshold: 0.35 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasRun]);

  // Sync DOM with physics
  useEffect(() => {
    if (!engineRef.current) return;
    const engine = engineRef.current;

    const syncDOM = () => {
      physicsObjectsRef.current.forEach((obj, index) => {
        const body = obj.body;
        const domNode = bubbleRefs.current[index];
        if (body && domNode) {
          const { x, y } = body.position;
          const angle = body.angle;
          // Sub-pixel transform for smooth rendering
          domNode.style.transform = `translate3d(${x - obj.width / 2}px, ${y - obj.height / 2}px, 0) rotate(${angle}rad)`;
        }
      });
    };

    Matter.Events.on(engine, 'afterUpdate', syncDOM);
    return () => Matter.Events.off(engine, 'afterUpdate', syncDOM);
  }, []);

  // Core Simulation setup
  const startSimulation = () => {
    const container = containerRef.current;
    if (!container || !engineRef.current) return;
    
    const engine = engineRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Add boundaries
    const wallOptions = { isStatic: true, render: { visible: false }, friction: 0.5 };
    const floor = Matter.Bodies.rectangle(width / 2, height + 50, width * 2, 100, wallOptions);
    const leftWall = Matter.Bodies.rectangle(-50, height / 2, 100, height * 2, wallOptions);
    const rightWall = Matter.Bodies.rectangle(width + 50, height / 2, 100, height * 2, wallOptions);
    
    Matter.World.add(engine.world, [floor, leftWall, rightWall]);

    // Add mouse control
    const mouse = Matter.Mouse.create(container);
    // Fix scroll bug when using Matter.js mouse
    mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
    mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    Matter.World.add(engine.world, mouseConstraint);

    // Staggered Spawning
    physicsObjectsRef.current = [];
    
    allSkillBubbles.forEach((skill, index) => {
      setTimeout(() => {
        const domNode = bubbleRefs.current[index];
        if (!domNode || !engineRef.current) return;

        // Get actual dimensions from DOM
        const rect = domNode.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        const chamferRadius = h / 2;

        const startX = width / 2 + (Math.random() - 0.5) * (width * 0.5);
        const startY = -100;
        
        const body = Matter.Bodies.rectangle(startX, startY, w, h, {
          chamfer: { radius: chamferRadius },
          restitution: 0.3,
          friction: 0.5,
          frictionAir: 0.02,
          density: 0.002,
          angle: (Math.random() - 0.5) * 0.4
        });

        physicsObjectsRef.current.push({ body, width: w, height: h });
        Matter.World.add(engine.world, body);

      }, index * (80 + Math.random() * 70)); // Stagger 80-150ms
    });

    // Run the engine
    Matter.Runner.run(runnerRef.current, engine);
  };

  // Handle Resize: recalculate walls and floor
  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current || !engineRef.current || !hasRun) return;
      
      clearTimeout(resizeTimeout.current);
      resizeTimeout.current = setTimeout(() => {
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        const world = engineRef.current.world;

        // Find existing static bodies and update them
        // This is a simplified approach: in a robust app we'd target them specifically.
        // Since we only added 3 static bodies initially + mouse constraint, we can filter.
        const staticBodies = world.bodies.filter(b => b.isStatic);
        Matter.World.remove(world, staticBodies);

        const wallOptions = { isStatic: true, render: { visible: false }, friction: 0.5 };
        const floor = Matter.Bodies.rectangle(width / 2, height + 50, width * 2, 100, wallOptions);
        const leftWall = Matter.Bodies.rectangle(-50, height / 2, 100, height * 2, wallOptions);
        const rightWall = Matter.Bodies.rectangle(width + 50, height / 2, 100, height * 2, wallOptions);
        
        Matter.World.add(world, [floor, leftWall, rightWall]);
        
        // Also update mouse constraint scale if needed, but usually it adapts
      }, 300);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout.current);
    };
  }, [hasRun]);

  return (
    <div 
      ref={containerRef}
      className="w-full relative overflow-hidden"
      style={{ height: 'clamp(380px, 42vh, 460px)' }}
    >
      {/* Fallback for reduced motion can be handled by wrapping this in a media query or separate logic. 
          For now, we place the bubbles out of view initially. */}
      {allSkillBubbles.map((skill, index) => (
        <SkillBubble 
          key={skill.name} 
          skill={skill} 
          ref={el => bubbleRefs.current[index] = el} 
          style={{
            // Hide offscreen before simulation starts
            transform: 'translate3d(-1000px, -1000px, 0)'
          }}
        />
      ))}
    </div>
  );
}
