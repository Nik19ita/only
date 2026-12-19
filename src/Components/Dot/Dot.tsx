import { FC, useEffect, useRef } from "react";
import getRotationCount from "../../helpers/getRotationCount";
import { useAppDispatch, useAppSelector } from "../../hooks/ReduxHook";
import {
  setActivePages,
  setDirectionMotion,
  setPosition,
  setRotationCount,
} from "../../store/slice";
import styles from "./Dot.module.scss";

interface IDotProps {
  number: number;
}

const Dot: FC<IDotProps> = ({ number }) => {
  const dispatch = useAppDispatch();
  const { activePage, positionActiveDot, plusDegRotation } = useAppSelector(
    (state) => state.project,
  );

  const refDot = useRef<HTMLButtonElement>(null);
  const degRotate = number * 60 - 120;

  useEffect(() => {
    if (number === 1) {
      const position = refDot.current!.getBoundingClientRect();
      dispatch(
        setPosition({ x: Math.trunc(position.x), y: Math.trunc(position.y) }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onClick = () => {
    const position = refDot.current!.getBoundingClientRect();
    if (
      Math.trunc(position.x) === positionActiveDot.x &&
      Math.trunc(position.y) === positionActiveDot.y
    ) {
      return;
    } else {
      dispatch(setRotationCount(getRotationCount(activePage, number)));
      dispatch(setActivePages(number));

      if (Math.trunc(position.x) >= positionActiveDot.x) {
        dispatch(setDirectionMotion("-"));
      } else {
        dispatch(setDirectionMotion("+"));
      }
    }
  };

  return (
    <button
      type="button"
      aria-label={`Перейти к периоду ${number}`}
      aria-current={activePage === number ? "step" : undefined}
      className={styles.wrapper}
      style={{ transform: `rotate(${degRotate}deg) translateX(266px)` }}
      onClick={onClick}
      ref={refDot}
    >
      <span
        className={styles.dot}
        style={{
          rotate: `${-degRotate - plusDegRotation}deg`,
        }}
      >
        {number}
      </span>
    </button>
  );
};

export default Dot;
