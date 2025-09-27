import Link from "next/link";
import styles from "./nav.module.scss";

import {
  PiHouseDuotone as HomeIcon,
  PiUserCircleDuotone as PersonIcon,
  PiMoon as MoonIcon,
} from "react-icons/pi";
export function Nav() {
  return (
    <nav className={styles.nav}>
      <Link href={"/"} className={styles.navStart}>
        <HomeIcon />
      </Link>
      <div className={styles.navList}>
        <Link className={styles.navItem} href={"/about"}>
          <PersonIcon />
          <span className={styles.navItem__name}>About</span>
        </Link>
      </div>
      <button className={styles.navEnd}>
        <MoonIcon />
      </button>
    </nav>
  );
}
