import Link from "next/link";
import styles from "./header.module.scss";
import { Nav } from "../Nav/Nav";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerText}>My location: Asia/Jakarta</div>
      <Nav />
      <div className={styles.headerText}>Your time: 03:32:39</div>
    </header>
  );
}
