import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import styles from "./AboutSection.module.css";

export default function ContactSection() {
  return (
    <address className={styles.contacts}>
      <a href="mailto:bean3260@naver.com"><FiMail aria-hidden />bean3260@naver.com</a>
      <div>
        <a href="https://github.com/Koh-Du-Beom" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub aria-hidden /><span>GitHub</span></a>
        <a href="https://www.linkedin.com/in/두범-고-304b1b40b" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin aria-hidden /><span>LinkedIn</span></a>
      </div>
    </address>
  );
}
