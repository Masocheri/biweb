import styles from "@/styles/HomeFirstSection.module.css";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPaperPlane,
    faEnvelope,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faGithub } from "@fortawesome/free-brands-svg-icons";
import img1 from "../../../public/images/1.png";
import Image from "next/image";

export default function HomeFirstSection({ language }) {
    const [border, setBorder] = useState(false);
    const [circle, setCircle] = useState(false);
    const [firstTitle, setFirstTitle] = useState(false);
    const [secondTitle, setSecondTitle] = useState(false);
    const [worksBtn, setWorksBtn] = useState(false);
    const [square, setSquare] = useState(false);
    const [information1, setInformation1] = useState(false);
    const [information2, setInformation2] = useState(false);
    const [information3, setInformation3] = useState(false);
    const [information4, setInformation4] = useState(false);
    const [mark, setMark] = useState(false);

    setTimeout(() => {
        setCircle(true);
    }, 200);

    setTimeout(() => {
        setBorder(true);
    }, 600);

    setTimeout(() => {
        setFirstTitle(true);
    }, 1000);

    setTimeout(() => {
        setSecondTitle(true);
    }, 1200);

    setTimeout(() => {
        setSquare(true);
        setWorksBtn(true);
    }, 1600);

    setTimeout(() => {
        setInformation1(true);
    }, 1700);

    setTimeout(() => {
        setInformation2(true);
    }, 1800);

    setTimeout(() => {
        setInformation3(true);
    }, 1900);

    setTimeout(() => {
        setInformation4(true);
    }, 2000);

    setTimeout(() => {
        setMark(true);
    }, 2200);

    return (
        <div
            className={`${styles.section_container} ${
                language === "persian" ? styles.persian : ""
            }`}
        >
            <span className={`${styles.info} ${mark ? styles.show : ""}`}>
                var canvas = document.getElementById('canvas'); var ctx =
                canvas.getContext('2d'); canvas.height = window.innerHeight;
                canvas.width = window.innerWidth;
                <br /> var texts = '- BIWEB -'.split('');
                <br /> var fontSize = 16; var columns = canvas.width / fontSize;
                ("function draw() ") ("ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';")
                <br /> ("ctx.fillRect(0, 0, canvas.width, canvas.height);")
                <br />
                ("ctx.fillStyle = '#00ff9c';") ("ctx.font = fontSize + 'px
                arial';") ("for var i = 0; i drops.length i++") var text =
                texts[Math.floor(Math.random() * texts.length)];
                <br />
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                <br />
                drops[i]++; setInterval(draw, 33); "
            </span>

            <div
                className={`${styles.circle} ${circle ? styles.show : ""}`}
            ></div>

            <div className={styles.top_section}>
                <div className={styles.top_section_top_section}>
                    <div
                        className={`${styles.mini_title} ${
                            firstTitle ? styles.show : ""
                        }`}
                    >
                        {language === "english" ? "Lorem Ipsum" : "لورم ایپسوم"}
                    </div>
                </div>

                {language === "persian" ? (
                    <div
                        className={`${styles.main_title} ${
                            secondTitle ? styles.show : ""
                        }`}
                    >
                        <span className={`${styles.letter} ${styles.letter_2}`}>
                            تایتل
                        </span>
                        <span className={`${styles.letter} ${styles.letter_2}`}>
                            بزرگ
                        </span>
                        <span className={`${styles.letter} ${styles.letter_4}`}>
                            برای
                        </span>
                        <span className={`${styles.letter} ${styles.letter_3}`}>
                            اینجاست
                        </span>
                        <span className={`${styles.letter} ${styles.letter_3}`}>
                            ولی
                        </span>
                        <span className={`${styles.letter} ${styles.letter_4}`}>
                            الان
                        </span>
                        <span className={`${styles.letter} ${styles.letter_3}`}>
                            فقط
                        </span>
                        <span className={`${styles.letter} ${styles.letter_2}`}>
                            لورم
                        </span>
                    </div>
                ) : (
                    <div
                        className={`${styles.main_title} ${
                            secondTitle ? styles.show : ""
                        }`}
                    >
                        <span className={styles.letter}>Big</span>
                        <span className={`${styles.letter} ${styles.letter_2}`}>
                            title
                        </span>
                        <span className={styles.letter}>is</span>
                        <span className={`${styles.letter} ${styles.letter_2}`}>
                            for
                        </span>
                        <span className={`${styles.letter} ${styles.letter_4}`}>
                            here
                        </span>
                        <span className={styles.letter}>But</span>
                        <span className={`${styles.letter} ${styles.letter_3}`}>
                            now
                        </span>
                        <span className={`${styles.letter} ${styles.letter_3}`}>
                            just
                        </span>
                        <span className={`${styles.letter} ${styles.letter_4}`}>
                            Lorem
                        </span>
                    </div>
                )}

                <div
                    className={`${styles.show_works_btn} ${
                        worksBtn ? styles.show : ""
                    }`}
                >
                    <div>
                        {language === "english"
                            ? "Always be on top with Biweb"
                            : "با بای وب همیشه بهترین باش"}
                    </div>
                    <span>
                        <FontAwesomeIcon icon={faCheck} />
                    </span>
                </div>
            </div>

            <div className={styles.bottom_section}>
                <div className={information1 ? styles.show : ""}>
                    <span>
                        <FontAwesomeIcon icon={faPaperPlane} />
                    </span>
                    biwebadmin
                </div>

                <div className={information2 ? styles.show : ""}>
                    <span>
                        <FontAwesomeIcon icon={faInstagram} />
                    </span>
                    biweb.ir
                </div>

                <div className={information3 ? styles.show : ""}>
                    <span>
                        <FontAwesomeIcon icon={faEnvelope} />
                    </span>
                    biweb.ir@gmail.com
                </div>

                <div className={information4 ? styles.show : ""}>
                    <span>
                        <FontAwesomeIcon icon={faGithub} />
                    </span>
                    biweb-ir
                </div>
            </div>

            <div className={`${styles.alert_text} ${mark ? styles.show : ""}`}>
                {language === "english"
                    ? "Be careful with your data !"
                    : "مواظب اطلاعات خودت باش !"}
            </div>

            <div className={`${styles.square} ${square ? styles.show : ""}`}>
                <Image
                    src={img1}
                    alt="home-image"
                    className={styles.main_image}
                />
            </div>

            <div
                className={`${styles.borderd} ${border ? styles.show : ""}`}
            ></div>

            <svg
                viewBox="0 0 160 160"
                width="160"
                height="160"
                className={`${styles.svg_box} ${border ? styles.show : ""}`}
            >
                <circle cx="80" cy="80" r="50" fill="#0a0a0a" />
                <g transform=" matrix(0.866, -0.5, 0.25, 0.433, 80, 80)">
                    <path
                        d="M 0,70 A 65,70 0 0,0 65,0 5,5 0 0,1 75,0 75,70 0 0,1 0,70Z"
                        fill="#00ff9c"
                    >
                        <animateTransform
                            attributeName="transform"
                            type="rotate"
                            from="360 0 0"
                            to="0 0 0"
                            dur="1s"
                            repeatCount="indefinite"
                        />
                    </path>
                </g>
                <path
                    d="M 50,0 A 50,50 0 0,0 -50,0Z"
                    transform="matrix(0.866, -0.5, 0.5, 0.866, 80, 80)"
                    fill="#0a0a0a"
                />
            </svg>

            <div className={`${styles.subtitle} ${mark ? styles.show : ""}`}>
                ITS TIME TO WORK TOGETHER !
            </div>
        </div>
    );
}
