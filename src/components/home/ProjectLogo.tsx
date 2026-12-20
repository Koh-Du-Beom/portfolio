import Image from "next/image";
import { FiLock } from "react-icons/fi";
import { pins } from "./atlas";
import styles from "./Portfolio.module.css";

export default function ProjectLogo({ id }: { id: string }) {
  const pin = pins.find(pin => pin.id === id)!;
  return (
    <span className={styles.logo} data-logo={pin.logo} aria-hidden>
      <Image src={"/logos/" + pin.logo} width={64} height={64} alt="" loading="eager" unoptimized />
      {id === "onprem" && <FiLock />}
    </span>
  );
}
