import Link from "next/link";
import styles from "./page.module.css";
import ModelViewer from "./ModelViewer";

export default function Home() {
  return (
    <>
      <ModelViewer
        url="https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/ToyCar/glTF-Binary/ToyCar.glb"
        width="100%"
        height="100%"
        minZoomDistance={0.1}
        
      />

      {/* 🌟 Foreground UI */}
      <div className={styles.pageContent}>
        <Link href="/register">
          <button>Register</button>
        </Link>
        <Link href="/login">
          <button>Login</button>
        </Link>
      </div>
    </>
  );
}
