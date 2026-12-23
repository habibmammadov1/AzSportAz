import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Əlaqə" };

const info = [
  { label: "Ad", value: "Goalx.az" },
  { label: "VÖEN", value: "7300902172" },
  { label: "Domen adının sahibi", value: "Azər Quliyev" },
  { label: "Məsul redaktor", value: "Quliyev Azər İsmayıl oğlu" },
];

export default function ContactPage() {
  return (
    <section className={styles.wrap}>
      <h1 className={styles.title}>Əlaqə</h1>
      <p className={styles.lead}>Sual, təklif və əməkdaşlıq üçün bizimlə əlaqə saxlayın.</p>

      <dl className={styles.list}>
        {info.map((item) => (
          <div key={item.label} className={styles.row}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
        <div className={styles.row}>
          <dt>Ünvan və əlaqə</dt>
          <dd className={styles.contacts}>
            <span>Arena Plaza</span>
            <a href="tel:+994554755887">055 475 58 87</a>
            <a href="mailto:rafaelmecidov9@gmail.com">rafaelmecidov9@gmail.com</a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
