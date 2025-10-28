import styles from "@/styles/Language.module.css";
import Image from "next/image";
import logoImg from "../../../public/images/logo.png";
import { useState } from "react";

export default function Language({ set, setLang }) {
    const [sec0, setSec0] = useState(false);
    const [sec1, setSec1] = useState(false);
    const [sec2, setSec2] = useState(false);
    const [sec3, setSec3] = useState(false);
    const [sec4, setSec4] = useState(false);

    setTimeout(() => {
        setSec0(true);
    }, 200);

    setTimeout(() => {
        setSec1(true);
    }, 600);

    setTimeout(() => {
        setSec2(true);
    }, 800);

    setTimeout(() => {
        setSec3(true);
    }, 1200);

    setTimeout(() => {
        setSec4(true);
    }, 1400);

    return (
        <div className={styles.language_container}>
            <Image
                src={logoImg}
                className={`${styles.logo_wrapper} ${sec0 ? styles.show : ""}`}
            />

            <div className={styles.welcome_box}>
                <div className={`${styles.welc_en} ${sec1 ? styles.show : ""}`}>
                    Welcome, choose your language
                </div>

                <div className={`${styles.welc_ps} ${sec2 ? styles.show : ""}`}>
                    خوش آمدید ، زبان خود را انتخاب کنید
                </div>
            </div>

            <div className={styles.lang_buttons}>
                <div
                    className={`${styles.lang_btn_ps} ${
                        sec3 ? styles.show : ""
                    }`}
                    onClick={() => {
                        set(true);
                        setLang("persian");
                    }}
                >
                    فارسی
                </div>

                <div
                    className={`${styles.lang_btn_en} ${
                        sec4 ? styles.show : ""
                    }`}
                    onClick={() => {
                        set(true);
                        setLang("english");
                    }}
                >
                    English
                </div>
            </div>
        </div>
    );
}
