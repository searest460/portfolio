declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any
  }
}

declare module 'react/jsx-runtime' {
  export const Fragment: any
  export const jsx: any
  export const jsxs: any
}

declare module 'react' {
  const React: any
  export default React
  export const StrictMode: any
  export const useEffect: any
  export const useMemo: any
  export const useRef: any
  export const useState: any
}

declare module 'react-dom/client' {
  export const createRoot: any
}

declare module 'framer-motion' {
  export const motion: any
  export const animate: any
  export const useMotionValue: any
  export const useMotionTemplate: any
  export const useTransform: any
}

declare module '@react-three/fiber' {
  export const Canvas: any
  export const useFrame: any
}

declare module 'three' {
  export const Color: any
  export type Group = any
  export type Mesh = any
  export type MeshStandardMaterial = any
  export type MeshBasicMaterial = any
}

declare module '@vitejs/plugin-react' {
  const plugin: any
  export default plugin
}

declare module 'vite' {
  export const defineConfig: any
}

