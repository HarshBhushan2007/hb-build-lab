import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Float } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { gsap } from "../animations/gsap";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { cn } from "../utils/cn";

function CameraRig() {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);

  useEffect(() => {
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      scroll.current = window.scrollY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        camera.position,
        { z: 11.5, y: 0.8 },
        { z: 7.4, y: 0, duration: 2.4, ease: "expo.out" },
      );
    });
    return () => context.revert();
  }, [camera]);

  useFrame((state, delta) => {
    const targetX = pointer.current.x * 0.55;
    const targetY = pointer.current.y * 0.28 + Math.min(scroll.current, 700) * 0.00045;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 2.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2.2, delta);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function OrbitRing({ radius, tube = 0.009, color, opacity = 0.3, speed = 0.05, tilt = 0 }) {
  const ref = useRef();
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += speed * delta;
    ref.current.rotation.x = tilt + Math.sin(state.clock.elapsedTime * 0.18) * 0.06;
  });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, tube, 8, 180]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

function CoreAssembly() {
  const coreRef = useRef();
  const innerRef = useRef();
  const shardGroup = useRef();

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.1;
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.18;
      innerRef.current.rotation.z += delta * 0.06;
    }
    if (shardGroup.current) {
      shardGroup.current.rotation.y += delta * 0.045;
      shardGroup.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.16) * 0.18;
    }
  });

  const shards = useMemo(
    () => [
      { position: [2.45, 0.3, -0.2], scale: 0.18, color: "#FFD43B", speed: 1.4 },
      { position: [-2.2, 1.25, -0.6], scale: 0.11, color: "#EF4444", speed: 1.1 },
      { position: [1.7, -1.3, 0.4], scale: 0.09, color: "#F5F3ED", speed: 1.7 },
      { position: [-1.5, -1.65, -1], scale: 0.14, color: "#FFD43B", speed: 0.9 },
      { position: [2.8, -1.1, -1.1], scale: 0.07, color: "#EF4444", speed: 1.2 },
    ],
    [],
  );

  return (
    <group ref={coreRef}>
      <mesh>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshStandardMaterial color="#303640" metalness={0.92} roughness={0.22} flatShading />
        <Edges color="#FFD43B" threshold={8} opacity={0.36} transparent />
      </mesh>

      <mesh ref={innerRef} scale={0.72}>
        <octahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial color="#12151A" metalness={0.72} roughness={0.34} emissive="#5B1118" emissiveIntensity={0.2} />
        <Edges color="#EF4444" threshold={1} opacity={0.46} transparent />
      </mesh>

      <mesh scale={0.19}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#FFD43B" />
      </mesh>
      <pointLight color="#FFD43B" intensity={5} distance={3.5} />

      <OrbitRing radius={2.05} color="#FFD43B" opacity={0.34} speed={0.15} tilt={0.92} />
      <OrbitRing radius={2.68} color="#EF4444" opacity={0.2} speed={-0.09} tilt={1.24} />
      <OrbitRing radius={3.18} color="#F5F3ED" opacity={0.1} speed={0.04} tilt={0.54} />

      <group ref={shardGroup}>
        {shards.map((shard, index) => (
          <Float key={index} speed={shard.speed} rotationIntensity={0.7} floatIntensity={0.85}>
            <mesh position={shard.position} scale={shard.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshBasicMaterial color={shard.color} wireframe transparent opacity={0.66} />
            </mesh>
          </Float>
        ))}
      </group>
    </group>
  );
}

function ParticleCloud() {
  const ref = useRef();
  const positions = useMemo(() => {
    const points = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i += 1) {
      const radius = 3.4 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      points[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      points[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      points[i * 3 + 2] = radius * Math.cos(phi);
    }
    return points;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.012;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#F5F3ED" size={0.018} transparent opacity={0.36} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function FramePylons() {
  const group = useRef();
  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y -= delta * 0.035;
  });
  return (
    <group ref={group}>
      {[0, 1, 2, 3].map((item) => {
        const angle = (item / 4) * Math.PI * 2 + Math.PI / 4;
        const color = item % 2 === 0 ? "#FFD43B" : "#EF4444";
        return (
          <group key={item} position={[Math.cos(angle) * 3.75, Math.sin(angle) * 1.2, Math.sin(angle) * 1.3]}>
            <mesh>
              <boxGeometry args={[0.035, 0.9, 0.035]} />
              <meshBasicMaterial color={color} transparent opacity={0.48} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <boxGeometry args={[0.15, 0.15, 0.15]} />
              <meshBasicMaterial color={color} wireframe transparent opacity={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Mascot() {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.26;
    group.current.position.y = -1.9 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
  });
  return (
    <group ref={group} position={[2.35, -1.9, 0.9]} scale={0.38}>
      <mesh position={[0, 0.82, 0]}>
        <boxGeometry args={[0.68, 0.54, 0.54]} />
        <meshStandardMaterial color="#F5F3ED" metalness={0.25} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.82, 0.29]}>
        <planeGeometry args={[0.43, 0.19]} />
        <meshBasicMaterial color="#090A0C" />
      </mesh>
      <mesh position={[0.1, 0.85, 0.3]}>
        <circleGeometry args={[0.038, 12]} />
        <meshBasicMaterial color="#EF4444" />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <capsuleGeometry args={[0.28, 0.48, 6, 14]} />
        <meshStandardMaterial color="#FFD43B" metalness={0.28} roughness={0.48} />
      </mesh>
      <mesh position={[-0.42, 0.16, 0]}>
        <boxGeometry args={[0.12, 0.62, 0.12]} />
        <meshStandardMaterial color="#202329" />
      </mesh>
      <mesh position={[0.42, 0.16, 0]}>
        <boxGeometry args={[0.12, 0.62, 0.12]} />
        <meshStandardMaterial color="#202329" />
      </mesh>
    </group>
  );
}

function SceneContent({ variant }) {
  const core = useRef();
  const { motionOn } = useMotionPreferences();

  useEffect(() => {
    if (!motionOn || !core.current) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(
        core.current.scale,
        { x: 0.1, y: 0.1, z: 0.1 },
        { x: 1, y: 1, z: 1, duration: 2, ease: "expo.out" },
      );
    });
    return () => context.revert();
  }, [motionOn]);

  return (
    <>
      <color attach="background" args={["#090A0C"]} />
      <fog attach="fog" args={["#090A0C", 8.5, 17]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[5, 5, 6]} intensity={2.2} color="#FFD43B" />
      <pointLight position={[-4.5, 0.5, 3]} intensity={8} color="#EF4444" distance={10} />
      <pointLight position={[4, -2.5, 2]} intensity={4} color="#FFD43B" distance={8} />

      <CameraRig />
      <group ref={core} position={[0, 0.1, 0]}>
        <CoreAssembly />
      </group>
      <ParticleCloud />
      <FramePylons />
      {variant === "home" ? <Mascot /> : null}

      <gridHelper args={[26, 26, "#2A2D34", "#1A1C21"]} position={[0, -2.7, 0]} material-transparent material-opacity={0.34} />
    </>
  );
}

export default function LabScene({ variant = "home" }) {
  const { motionOn } = useMotionPreferences();
  return (
    <div
      className={cn(
        "pointer-events-none absolute",
        variant === "home"
          ? "inset-y-0 right-0 h-full w-[78%] opacity-90 sm:w-[72%] lg:w-[68%]"
          : "right-[-12%] top-0 h-[82vh] w-[72vw] opacity-45",
      )}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={motionOn ? "always" : "demand"}
        camera={{ position: [0, 0, 7.4], fov: 39 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <SceneContent variant={variant} />
      </Canvas>
    </div>
  );
}
