import Link from "next/link";
import { FiGithub, FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";
import { SiNotion } from "react-icons/si";
import styles from "./AboutSection.module.css";

export default function ContactSection() {
  return (
    <address className={styles.contacts}>
      <a href="mailto:beanleaf3260@gmail.com"><FiMail />beanleaf3260@gmail.com</a>
      <a href="mailto:bean3260@naver.com"><FiMail />bean3260@naver.com</a>
      <div>
        <a href="https://github.com/Koh-Du-Beom" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><FiGithub /></a>
        <a href="https://www.linkedin.com/in/%EB%91%90%EB%B2%94-%EA%B3%A0-304b1b40b/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><FiLinkedin /></a>
        <a href="https://www.instagram.com/dubeom/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><FiInstagram /></a>
        <Link href="/notion" aria-label="Notion" title="Notion"><SiNotion /></Link>
      </div>
    </address>
  );
}
