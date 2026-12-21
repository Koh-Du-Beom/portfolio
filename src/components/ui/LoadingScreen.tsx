import { SITE_NAME } from "@/lib/site";
import styles from "./LoadingScreen.module.css";

export default function LoadingScreen() {
  return (
    <div className={styles.screen} role="status">
      <div className={styles.orbit} aria-hidden />
      <p className={styles.title} aria-hidden>잠시 후, 두범 행성에 착륙합니다.</p>
      <div className={styles.track} aria-hidden />
      <span className="sr-only">{SITE_NAME}를 불러오는 중입니다.</span>
    </div>
  );
}
