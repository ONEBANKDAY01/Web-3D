"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Text } from "@react-three/drei"
import { useState } from "react"

function FilmSheet() {
  // Converting real-world dimensions: 5cm x 6cm x 0.4mm thickness
  const layerThickness = 0.1 // 0.4mm total thickness divided into layers

  return (
    <group>
      {/* Base Film Layer - Silk Protein (Fibroin) */}
      <mesh position={[0, -layerThickness * 1.5, 0]}>
        <boxGeometry args={[5, layerThickness, 6]} />
        <meshStandardMaterial color="#8b5cf6" transparent={true} opacity={0.9} roughness={0.2} metalness={0.1} />
      </mesh>

      {/* Active Layer - Aloe Vera Extract */}
      <mesh position={[0, -layerThickness * 0.5, 0]}>
        <boxGeometry args={[5, layerThickness, 6]} />
        <meshStandardMaterial color="#22c55e" transparent={true} opacity={0.7} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Active Layer - Turmeric Extract */}
      <mesh position={[0, layerThickness * 0.5, 0]}>
        <boxGeometry args={[5, layerThickness, 6]} />
        <meshStandardMaterial color="#ef4444" transparent={true} opacity={0.7} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Protective Layer - Snail Mucus & Glycerol */}
      <mesh position={[0, layerThickness * 1.5, 0]}>
        <boxGeometry args={[5, layerThickness, 6]} />
        <meshStandardMaterial color="#8b5cf6" transparent={true} opacity={0.8} roughness={0.1} metalness={0.3} />
      </mesh>

      {/* Arrow from Layer 1 (Purple - Base Layer) */}
      <group position={[4, -layerThickness * 1.5, 0]}>
        <mesh position={[1, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.2, 0.8, 8]} />
          <meshStandardMaterial
            color="#8b5cf6"
            metalness={0.8}
            roughness={0.2}
            emissive="#4c1d95"
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh position={[0.3, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 1.2, 8]} />
          <meshStandardMaterial
            color="#8b5cf6"
            metalness={0.8}
            roughness={0.2}
            emissive="#4c1d95"
            emissiveIntensity={0.3}
          />
        </mesh>
        <Text position={[2.5, 0, 0.01]} fontSize={0.3} color="#ffffff" anchorX="center" anchorY="middle">
          แผ่นฟิล์ม
        </Text>
      </group>

      {/* Arrow from Layer 2 (Green - Aloe Vera) */}
      <group position={[-4, -layerThickness * 0.5, 0]}>
        <mesh position={[-1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.2, 0.8, 8]} />
          <meshStandardMaterial
            color="#22c55e"
            metalness={0.8}
            roughness={0.2}
            emissive="#15803d"
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh position={[-0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 1.2, 8]} />
          <meshStandardMaterial
            color="#22c55e"
            metalness={0.8}
            roughness={0.2}
            emissive="#15803d"
            emissiveIntensity={0.3}
          />
        </mesh>
        <Text position={[-4.0, 0, 0.01]} fontSize={0.3} color="#ffffff" anchorX="center" anchorY="middle">
          สมุนไพรจากว่านหางจระเข้และขมิ้นชัน
        </Text>
      </group>

      {/* Arrow from Layer 3 (Red - Turmeric) */}
      <group position={[0, layerThickness * 0.5, 4]}>
        <mesh position={[0, 0, 1]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.2, 0.8, 8]} />
          <meshStandardMaterial
            color="#ef4444"
            metalness={0.8}
            roughness={0.2}
            emissive="#dc2626"
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh position={[0, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 1.2, 8]} />
          <meshStandardMaterial
            color="#ef4444"
            metalness={0.8}
            roughness={0.2}
            emissive="#dc2626"
            emissiveIntensity={0.3}
          />
        </mesh>
        <Text position={[0, 0.01, 1.8]} fontSize={0.3} color="#ffffff" anchorX="center" anchorY="middle">
          โปรตีนไฟรโบรอิน
        </Text>
      </group>
    </group>
  )
}

export default function Home() {
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null)

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-900 to-slate-700 flex">
      {/* 3D Visualization */}
      <div className="flex-1">
        <Canvas camera={{ position: [8, 6, 8], fov: 60 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} />
          <FilmSheet />
          <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
          <Environment preset="studio" />
        </Canvas>
      </div>

      {/* Information Panel */}
      <div className="w-96 bg-white/95 backdrop-blur-sm p-6 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">แผ่นฟิล์มสมานแผลชีวภาพ</h1>
            <p className="text-sm text-gray-600">Biomedical Wound Healing Film Patch</p>
          </div>

          {/* Product Specifications */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h2 className="font-semibold text-gray-900 mb-3">ข้อมูลผลิตภัณฑ์</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">ขนาด:</span>
                <span className="font-medium">5.0 × 6.0 cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ความหนา:</span>
                <span className="font-medium">0.4 mm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ชนิด:</span>
                <span className="font-medium">ย่อยสลายได้ตามธรรมชาติ</span>
              </div>
            </div>
          </div>

          {/* Active Ingredients */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h2 className="font-semibold text-gray-900 mb-3">สารสกัดจากว่านหางจระเข้</h2>
            <ul className="text-sm space-y-1 text-gray-700">
              <li>• Aloin - สารต้านอักเสบ</li>
              <li>• Aloeverin - ช่วยสมานแผล</li>
              <li>• Acemannan - กระตุ้นการสร้างเนื้อเยื่อใหม่</li>
              <li>• Vitamin A, C, E - สารต้านอนุมูลอิสระ</li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <h2 className="font-semibold text-gray-900 mb-3">สารสกัดจากขมิ้นชัน</h2>
            <ul className="text-sm space-y-1 text-gray-700">
              <li>• Curcumin - สารต้านอักเสบและแบคทีเรีย</li>
              <li>• Demethoxycurcumin - ต้านอนุมูลอิสระ</li>
              <li>• Bisdemethoxycurcumin - ช่วยลดการอักเสบ</li>
              <li>• Turmerone - สารต้านเชื้อโรค</li>
              <li>• Zingiberene - ช่วยลดอาการปวด</li>
            </ul>
          </div>

          {/* Base Materials */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h2 className="font-semibold text-gray-900 mb-3">สารตั้งต้นฟิล์ม</h2>
            <ul className="text-sm space-y-1 text-gray-700">
              <li>• รังไหม (โปรตีนไฟรโบรอิน) - โครงสร้างหลัก</li>
              <li>• กลีเซอรอล - ช่วยความยืดหยุ่น</li>
              <li>• กรดอะซิติก - ปรับค่า pH</li>
              <li>• เมือกหอยทาก - ช่วยสมานแผล</li>
            </ul>
          </div>

          {/* Benefits */}
          <div className="bg-purple-50 p-4 rounded-lg">
            <h2 className="font-semibold text-gray-900 mb-3">สรรพคุณ</h2>
            <ul className="text-sm space-y-1 text-gray-700">
              <li>✓ สมานแผลได้เร็ว</li>
              <li>✓ ต้านเชื้อแบคทีเรีย</li>
              <li>✓ ป้องกันแผลติดเชื้อ</li>
              <li>✓ ควบคุมความชุ่มชื้น</li>
              <li>✓ ลดรอยแผลเป็น</li>
              <li>✓ ย่อยสลายได้ตามธรรมชาติ</li>
              <li>✓ ปลอดภัยต่อผิวหนัง</li>
            </ul>
          </div>

          {/* Usage Instructions */}
          <div className="bg-indigo-50 p-4 rounded-lg">
            <h2 className="font-semibold text-gray-900 mb-3">วิธีใช้</h2>
            <ol className="text-sm space-y-1 text-gray-700 list-decimal list-inside">
              <li>ทำความสะอาดแผลให้สะอาด</li>
              <li>แกะแผ่นฟิล์มออกจากบรรจุภัณฑ์</li>
              <li>ติดแผ่นฟิล์มบนแผล</li>
              <li>กดเบาๆ ให้แผ่นฟิล์มติดแน่น</li>
              <li>เปลี่ยนทุก 24-48 ชั่วโมง</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
