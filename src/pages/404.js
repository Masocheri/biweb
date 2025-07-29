import styles from "@/styles/Error.module.css";
import Link from "next/link";

export default function Custom404() {
    return (
        <div className={styles.error_container}>
            <div className={styles.main_error}>404</div>

            <div className={styles.error_description}>Page Not Found</div>

            <Link className={styles.back_btn} href={"/"}>
                Back to Website
            </Link>
        </div>
    );
}
