import { FunctionComponent, useMemo, type CSSProperties } from "react";
import styles from "./SubContainer.module.css";

export type SubContainerType = {
  className?: string;
  heading?: string;
  paragraph?: string;
  text?: string;

  /** Style props */
  textContainerMinWidth?: CSSProperties["minWidth"];
  abstractDesignAlignItems?: CSSProperties["alignItems"];
  frameButtonPadding?: CSSProperties["padding"];
  frameButtonJustifyContent?: CSSProperties["justifyContent"];
  frameDivJustifyContent?: CSSProperties["justifyContent"];
  frameDivPadding?: CSSProperties["padding"];
};

const SubContainer: FunctionComponent<SubContainerType> = ({
  className = "",
  textContainerMinWidth,
  heading,
  paragraph,
  abstractDesignAlignItems,
  frameButtonPadding,
  frameButtonJustifyContent,
  frameDivJustifyContent,
  frameDivPadding,
  text,
}) => {
  const textContainerStyle: CSSProperties = useMemo(() => {
    return {
      minWidth: textContainerMinWidth,
    };
  }, [textContainerMinWidth]);

  const abstractDesignStyle: CSSProperties = useMemo(() => {
    return {
      alignItems: abstractDesignAlignItems,
    };
  }, [abstractDesignAlignItems]);

  const frameButtonStyle: CSSProperties = useMemo(() => {
    return {
      padding: frameButtonPadding,
      justifyContent: frameButtonJustifyContent,
    };
  }, [frameButtonPadding, frameButtonJustifyContent]);

  const frameDivStyle: CSSProperties = useMemo(() => {
    return {
      justifyContent: frameDivJustifyContent,
      padding: frameDivPadding,
    };
  }, [frameDivJustifyContent, frameDivPadding]);

  return (
    <section className={[styles.subContainer, className].join(" ")}>
      <div className={styles.textContainer} style={textContainerStyle}>
        <h1 className={styles.heading}>{heading}</h1>
        <div className={styles.paragraph}>{paragraph}</div>
        <div
          className={styles.abstractDesign}
          style={abstractDesignStyle}
        >
          <img
            className={styles.abstractDesignChild}
            alt=""
            src={`${import.meta.env.BASE_URL}Frame-3186.svg`}
          />
          <button
            className={styles.abstractDesignInner}
            style={frameButtonStyle}
          >
            <img
              className={styles.frameChild}
              alt=""
              src={`${import.meta.env.BASE_URL}Frame-3187.svg`}
            />
          </button>
          <div className={styles.frameDiv} style={frameDivStyle}>
            <img
              className={styles.frameItem}
              alt=""
              src={`${import.meta.env.BASE_URL}Frame-3188.svg`}
            />
          </div>
        </div>
      </div>
      <button className={styles.button}>
        <div className={styles.text}>{text}</div>
      </button>
    </section>
  );
};

export default SubContainer;
