import styles from "../Alert.module.css";

export const ActionButton = ({ text, onClick }) => {
  return (
    <button onClick={onClick} className={styles.btn}>
      {text}
    </button>
  );
};
