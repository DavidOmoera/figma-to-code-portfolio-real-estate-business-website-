import { FunctionComponent, useMemo, type CSSProperties } from "react";
import styles from "./Container1.module.css";

export type Container1Type = {
  className?: string;
  icon?: string;
  labels?: string;

  /** Style props */
  containerJustifyContent?: CSSProperties["justifyContent"];
};

const Container1: FunctionComponent<Container1Type> = ({
  className = "",
  containerJustifyContent,
  icon,
  labels,
}) => {
  const containerStyle: CSSProperties = useMemo(() => {
    return {
      justifyContent: containerJustifyContent,
    };
  }, [containerJustifyContent]);

  return (
    <div
      className={[styles.container, className].join(" ")}
      style={containerStyle}
    >
      <div className={styles.iconContainer}>
        <div className={styles.container2}>
          <img className={styles.icon} alt="" src={icon} />
        </div>
      </div>
      <h3 className={styles.labels}>{labels}</h3>
      <img className={styles.icon2} alt="" src={`${import.meta.env.BASE_URL}Icon1.svg`} />
    </div>
  );
};

export default Container1;
