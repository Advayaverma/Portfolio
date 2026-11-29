import { useMemo } from "react";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { GlbModel } from "./GlbModel";
import { roadCurve } from "./roadPath";

interface RadiatorSpringsTownProps {
  nightFactor: number;
}

function getRoadsideTransform(t: number, side: -1 | 1, offset: number) {
  const pt = roadCurve.getPointAt(t);
  const tan = roadCurve.getTangentAt(t).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(tan, up).normalize();
  const pos = pt.clone().addScaledVector(right, side * offset);
  const rotY = Math.atan2(tan.x, tan.z);
  return { position: [pos.x, 0, pos.z] as [number, number, number], rotY };
}

export function RadiatorSpringsTown({ nightFactor }: RadiatorSpringsTownProps) {
  const entranceGate = useMemo(() => getRoadsideTransform(0.06, 1, 0), []);
  // Left side (South): Curios (start) -> Mater's Salvage -> Cozy Cone -> Luigi's
  const curiosSpot = useMemo(() => getRoadsideTransform(0.12, -1, 12.0), []);
  const matersJunkyard = useMemo(() => getRoadsideTransform(0.22, -1, 13.0), []);
  const cozyCone = useMemo(() => getRoadsideTransform(0.42, -1, 12.5), []);
  const luigisTires = useMemo(() => getRoadsideTransform(0.64, -1, 12.0), []);

  // Right side (North): Fillmore's -> Flo's V8 -> Ramone's -> Doc's Clinic
  const fillmoresSpot = useMemo(() => getRoadsideTransform(0.34, 1, 13.5), []);
  const flosCafe = useMemo(() => getRoadsideTransform(0.68, 1, 13.0), []);
  const ramonesArt = useMemo(() => getRoadsideTransform(0.82, 1, 12.5), []);
  const docsClinicSpot = useMemo(() => getRoadsideTransform(0.93, 1, 13.5), []);

  return (
    <group>
      {/* 1. GREEN HIGHWAY ENTRANCE GANTRY ("Radiator Springs") */}
      <group position={entranceGate.position} rotation={[0, entranceGate.rotY, 0]}>
        <mesh position={[-4.2, 3.2, 0]}>
          <cylinderGeometry args={[0.14, 0.16, 6.4, 8]} />
          <meshStandardMaterial color="#71717a" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[4.2, 3.2, 0]}>
          <cylinderGeometry args={[0.14, 0.16, 6.4, 8]} />
          <meshStandardMaterial color="#71717a" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, 6.3, 0]}>
          <boxGeometry args={[8.8, 0.24, 0.24]} />
          <meshStandardMaterial color="#71717a" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, 5.9, 0.18]}>
          <boxGeometry args={[4.6, 1.8, 0.14]} />
          <meshStandardMaterial color="#14532d" roughness={0.6} />
        </mesh>
        <Html position={[0, 5.9, 0]} center distanceFactor={16} zIndexRange={[10, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded border-2 border-white/80 bg-[#14532d] px-3 py-1 text-xs font-bold tracking-wide text-white shadow-lg">
            Radiator Springs ↘
          </div>
        </Html>
      </group>

      {/* 2. RADIATOR SPRINGS CURIOS (curios.glb) */}
      <group position={curiosSpot.position} rotation={[0, curiosSpot.rotY + Math.PI, 0]}>
        <GlbModel url="/models/buildings/curios.glb" targetLength={10} />
      </group>

      {/* 3. MATER'S TOWING & SALVAGE (mater_junkyard.glb) */}
      <group position={matersJunkyard.position} rotation={[0, matersJunkyard.rotY, 0]}>
        <GlbModel url="/models/buildings/mater_junkyard.glb" targetLength={13} />
      </group>

      {/* 4. COZY CONE MOTEL (cozy_cone.glb signboard + Cone Cabins & Office from Cozy_Cone_Motel.jpg) */}
      <group position={cozyCone.position} rotation={[0, cozyCone.rotY - Math.PI / 2, 0]}>
        {/* Signboard GLB placed at roadside front */}
        <group position={[-4.5, 0, 4.2]}>
          <GlbModel url="/models/buildings/cozy_cone.glb" targetLength={3.4} />
        </group>

        {/* Tilted Tan/Orange Office + Angled Glass Front */}
        <mesh position={[3.8, 1.45, 2.0]} castShadow receiveShadow>
          <boxGeometry args={[5.2, 2.9, 4.2]} />
          <meshStandardMaterial color="#3f3f46" roughness={0.45} metalness={0.35} />
        </mesh>
        <mesh position={[4.2, 3.1, 2.2]} rotation={[0, 0, -0.09]} castShadow>
          <boxGeometry args={[7.4, 0.28, 5.4]} />
          <meshStandardMaterial color="#d97706" roughness={0.4} />
        </mesh>

        {/* 4 Iconic Orange Traffic-Cone Cabins (truncated cones + white doors + awnings) */}
        {[
          [-3.6, -2.6],
          [-0.2, -3.6],
          [3.2, -3.6],
          [6.6, -2.6],
        ].map(([cx, cz], i) => (
          <group key={i} position={[cx, 0, cz]}>
            <mesh position={[0, 0.18, 0]}>
              <boxGeometry args={[3.4, 0.36, 3.4]} />
              <meshStandardMaterial color="#ea580c" roughness={0.5} />
            </mesh>
            <mesh position={[0, 2.5, 0]} castShadow>
              <cylinderGeometry args={[0.45, 1.75, 4.6, 18]} />
              <meshStandardMaterial
                color="#f97316"
                emissive="#ea580c"
                emissiveIntensity={0.08 + nightFactor * 0.22}
                roughness={0.45}
              />
            </mesh>
            {/* White garage door */}
            <mesh position={[0, 1.0, 1.42]}>
              <boxGeometry args={[1.45, 1.7, 0.14]} />
              <meshStandardMaterial color="#e4e4e7" roughness={0.4} />
            </mesh>
            {/* Striped awning */}
            <mesh position={[0, 1.95, 1.58]} rotation={[0.3, 0, 0]}>
              <boxGeometry args={[1.65, 0.1, 0.6]} />
              <meshStandardMaterial color="#fef2f2" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 5. FILLMORE'S TASTE-IN (fillmores.glb) */}
      <group position={fillmoresSpot.position} rotation={[0, fillmoresSpot.rotY + Math.PI / 2, 0]}>
        <GlbModel url="/models/buildings/fillmores.glb" targetLength={12} />
      </group>

      {/* 6. FLO'S V8 CAFÉ (flos_cafe.glb) */}
      <group position={flosCafe.position} rotation={[0, flosCafe.rotY - Math.PI / 2, 0]}>
        <GlbModel url="/models/buildings/flos_cafe.glb" targetLength={14} />
      </group>

      {/* 7. LUIGI'S CASA DELLA TIRES (luigis.glb) */}
      <group position={luigisTires.position} rotation={[0, luigisTires.rotY + Math.PI / 2, 0]}>
        <GlbModel url="/models/buildings/luigis.glb" targetLength={11.5} />
      </group>

      {/* 8. RAMONE'S HOUSE OF BODY ART (ramones.glb) */}
      <group position={ramonesArt.position} rotation={[0, ramonesArt.rotY + Math.PI / 2, 0]}>
        <GlbModel url="/models/buildings/ramones.glb" targetLength={12} />
      </group>

      {/* 9. DOC HUDSON'S CLINIC (docsClinic.glb) */}
      <group position={docsClinicSpot.position} rotation={[0, docsClinicSpot.rotY + Math.PI / 2, 0]}>
        <GlbModel url="/models/buildings/docsClinic.glb" targetLength={11} />
      </group>

      {/* 10. RADIATOR SPRINGS COURTHOUSE & STANLEY'S STATUE */}
      <group position={[0, 0, -84]}>
        <GlbModel url="/models/buildings/courthouse.glb" targetLength={16} rotationY={Math.PI} />
        <group position={[0, 0, 11.5]}>
          <GlbModel
            url="/models/buildings/statue_frontOfCourt.glb"
            targetLength={3.2}
            rotationY={Math.PI}
          />
        </group>
      </group>
    </group>
  );
}
