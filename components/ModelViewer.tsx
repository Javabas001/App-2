import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center, Bounds } from '@react-three/drei';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import Spinner from './Spinner';

interface StlModelProps {
  stlContent: string;
}

const StlModel: React.FC<StlModelProps> = ({ stlContent }) => {
  const geometry = useMemo(() => {
    if (!stlContent) return null;
    try {
      return new STLLoader().parse(stlContent);
    } catch (e) {
      console.error("Failed to parse STL content:", e);
      return null;
    }
  }, [stlContent]);

  if (!geometry) return null;

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color="royalblue"
        metalness={0.2}
        roughness={0.5}
      />
    </mesh>
  );
};

interface ModelViewerProps {
  stlContent: string;
  isLoading: boolean;
}

const ModelViewer: React.FC<ModelViewerProps> = ({ stlContent, isLoading }) => {
  return (
    <div className="w-full h-full relative">
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 bg-opacity-75 z-10">
          <Spinner />
          <p className="mt-4 text-lg">Generating Model...</p>
        </div>
      )}
      {!isLoading && !stlContent && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-4">Your 3D model will appear here</p>
          </div>
        </div>
      )}
      <Canvas shadows camera={{ position: [50, 50, 50], fov: 35 }}>
        <Suspense fallback={null}>
            {stlContent && (
                <Bounds fit clip observe margin={1.2}>
                    <Center>
                        <StlModel stlContent={stlContent} />
                    </Center>
                </Bounds>
            )}
        </Suspense>
        
        <ambientLight intensity={0.8} />
        <directionalLight
          position={[10, 20, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <hemisphereLight intensity={0.3} groundColor="black" />
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
};

export default ModelViewer;
