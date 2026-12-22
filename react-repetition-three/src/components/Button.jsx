import styles from "../Alert.module.css";

export const Button = ({text}) => {
  const handleClick = (e) => {
    console.log("Clicked element: ", e.target);
    console.log("Clicked coords: ", e.clientX, e.clientY);
    console.log("Which mouse button? ", e.button)
    alert("Thanks for click");
  };
  return (
    <button className={styles.btn} onClick={handleClick}>
      {text}
    </button>
  );
};
