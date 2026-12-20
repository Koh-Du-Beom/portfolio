import styles from "./LoadingScreen.module.css";

export default function LoadingScreen() {
  return (
    <div className={styles.screen} role="status">
      <div className={styles.orbit} aria-hidden />
      <span className="sr-only">포트폴리오를 불러오는 중입니다.</span>
    </div>
  );
}
