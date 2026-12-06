"use client";

function Brass() {
  return <meshStandardMaterial color="#c9a24b" metalness={1} roughness={0.28} />;
}

// Thread rings stacked along the local Y axis
function Rings({ count = 7, length = 1.1, radius = 0.58 }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <mesh
          key={i}
          position={[0, (i + 0.5) * (length / count), 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[radius, 0.04, 10, 40]} />
          <Brass />
        </mesh>
      ))}
    </>
  );
}

export function Nipple() {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.95, 0.95, 0.9, 6]} />
        <Brass />
      </mesh>
      {[1, -1].map((s) => (
        <group key={s} scale={[1, s, 1]}>
          <mesh position={[0, 1.2, 0]}>
            <cylinderGeometry args={[0.6, 0.6, 1.5, 48]} />
            <Brass />
          </mesh>
          <group position={[0, 0.5, 0]}>
            <Rings count={9} length={1.4} radius={0.6} />
          </group>
        </group>
      ))}
    </group>
  );
}

export function BallValve() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.95, 48, 48]} />
        <Brass />
      </mesh>

      {[1, -1].map((s) => (
        <group key={s} scale={[1, s, 1]}>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.75, 0.75, 0.35, 6]} />
            <Brass />
          </mesh>
          <mesh position={[0, 1.3, 0]}>
            <cylinderGeometry args={[0.55, 0.55, 1.2, 40]} />
            <Brass />
          </mesh>
          <group position={[0, 0.7, 0]}>
            <Rings count={7} length={1.2} radius={0.55} />
          </group>
        </group>
      ))}

      {/* Stem and handle */}
      <mesh position={[0, 0, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.8, 24]} />
        <Brass />
      </mesh>
      <mesh position={[0.6, 0, 1.55]}>
        <boxGeometry args={[2, 0.14, 0.26]} />
        <meshStandardMaterial color="#b3392b" metalness={0.3} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function Elbow() {
  return (
    <group position={[-0.5, -0.5, 0]}>
      <mesh>
        <sphereGeometry args={[0.6, 40, 40]} />
        <Brass />
      </mesh>

      {/* Vertical arm */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 1.8, 40]} />
        <Brass />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.75, 0.75, 0.35, 6]} />
        <Brass />
      </mesh>
      <group position={[0, 1.0, 0]}>
        <Rings count={7} length={1.1} radius={0.56} />
      </group>

      {/* Horizontal arm */}
      <group rotation={[0, 0, -Math.PI / 2]}>
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 1.8, 40]} />
          <Brass />
        </mesh>
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.75, 0.75, 0.35, 6]} />
          <Brass />
        </mesh>
        <group position={[0, 1.0, 0]}>
          <Rings count={7} length={1.1} radius={0.56} />
        </group>
      </group>
    </group>
  );
}