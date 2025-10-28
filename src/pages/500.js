import styles from "@/styles/Error.module.css";
import Link from "next/link";

export default function Custom500() {
    return (
        <div className={styles.error_container}>
            <div className={styles.main_error}>500</div>

            <div className={styles.error_description}>
                Server-side error occurred
            </div>

            <Link className={styles.back_btn} href={"/"}>
                Back to Website
            </Link>
        </div>
    );
}
