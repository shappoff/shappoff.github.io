import type { Metadata } from "next";
import Link from "next/link";
import ProtectedEmail from "./ProtectedEmail";
import styles from "./page.module.css";

export const metadata: Metadata = {
    title: "Hyundai Solaris 2015 продан — VIN Z94CU41DAFR399870",
    description:
        "Hyundai Solaris 2015 года продан. Информация об автомобиле по VIN Z94CU41DAFR399870 и регистрационному номеру 1651PB-7.",
    keywords: [
        "Hyundai Solaris продан",
        "Z94CU41DAFR399870",
        "1651PB-7",
        "1651РВ-7",
        "VIN Hyundai Solaris",
        "Hyundai Solaris 2015",
    ],
    alternates: { canonical: "/hyundai-solaris-sold/" },
    openGraph: {
        title: "Hyundai Solaris 2015 продан",
        description:
            "Страница об автомобиле Hyundai Solaris 2015 года. VIN Z94CU41DAFR399870, регистрационный номер 1651PB-7.",
        url: "/hyundai-solaris-sold/",
    },
    robots: { index: true, follow: true },
};

export default function HyundaiSolarisSoldPage() {
    return (
        <article className={styles.page}>
            <header className={styles.header}>
                <Link className={styles.homeLink} href="/">
                    shappoff.github.io
                </Link>
                <p className={styles.status}>Автомобиль продан</p>
                <h1>Продан Hyundai Solaris 2015 года</h1>
                <p className={styles.lead}>
                    Я продал автомобиль из объявления на av.by. Эта страница
                    сохранена, чтобы информацию о машине можно было найти по
                    VIN-номеру и регистрационному номеру.
                </p>
                <a
                    className={styles.listingLink}
                    href="https://cars.av.by/hyundai/solaris/147078936"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Открыть исходное объявление на av.by
                </a>
            </header>

            <section className={styles.section} aria-labelledby="identifiers">
                <h2 id="identifiers">Идентификаторы автомобиля</h2>
                <dl className={styles.identifiers}>
                    <div>
                        <dt>VIN</dt>
                        <dd>Z94CU41DAFR399870</dd>
                    </div>
                    <div>
                        <dt>Регистрационный номер</dt>
                        <dd>
                            1651PB-7 <span>(кириллицей: 1651РВ-7)</span>
                        </dd>
                    </div>
                </dl>
            </section>

            <section className={styles.section} aria-labelledby="details">
                <h2 id="details">Информация об автомобиле</h2>
                <p>
                    Hyundai Solaris, 2015 год выпуска, рестайлинг, кузов седан.
                    Бензиновый атмосферный двигатель 1,6 л (123 л. с.),
                    шестиступенчатая механическая коробка передач. На момент
                    продажи пробег составлял 204 000 км.
                </p>
                <p>
                    Объявление:{" "}
                    <a href="https://cars.av.by/hyundai/solaris/147078936">
                        Hyundai Solaris на av.by
                    </a>
                    .
                </p>
            </section>

            <section className={styles.section} aria-labelledby="accident">
                <h2 id="accident">История ДТП и кузовного ремонта</h2>
                <p>
                    Дополнительно сообщаю: автомобиль был в ДТП, получил сильный
                    удар сзади слева, после которого было смещение. Вытягивали
                    багажник, чтобы выровнять зазоры задних дверей.
                </p>
                <p>
                    Из нюансов по кузову — коррозия по низам дверей, скрывать и замазывать ничего не стал, всё честно видно на фото.
                    Консультировался со специалистами - двери только под замену,восстановлению и ремонту не подлежит
                </p>
                <p>
                    Был помят кузов над задней дверью (уж не помню с какой стороны), помяли на СТО на подъемнике - ремонтировалось
                </p>
            </section>

            <section className={styles.section} aria-labelledby="contact">
                <h2 id="contact">Связаться со мной</h2>
                <ProtectedEmail />
            </section>
        </article>
    );
}
