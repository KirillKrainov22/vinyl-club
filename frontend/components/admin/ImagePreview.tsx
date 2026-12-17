import { useState } from "react";
import styles from "./admin.module.css";

export default function ImagePreview({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <span className={styles.placeholder}>Нет обложки</span>;

  return <img className={styles.cover} src={src} alt="Обложка пластинки" onError={() => setFailed(true)} />;
}
