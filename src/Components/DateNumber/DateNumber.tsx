import { FC, useEffect, useState } from "react";
import data from "../../Copyright.ts";
import { useAppSelector } from "../../hooks/ReduxHook";
import styles from "./DateNumber.module.scss";

interface IDateNumberProps {
  numberComponent: "first" | "second";
}

const DateNumber: FC<IDateNumberProps> = ({ numberComponent }) => {
  const numberData = numberComponent === "first" ? 0 : 1;
  const activePage = useAppSelector((state) => state.project.activePage);
  const [dateNumber, setDateNumber] = useState(data[0][numberData]);

  useEffect(() => {
    const target = data[activePage - 1][numberData];
    if (target === dateNumber) return;

    const timeout = window.setTimeout(() => {
      setDateNumber((current) => current + Math.sign(target - current));
    }, 30);

    return () => window.clearTimeout(timeout);
  }, [dateNumber, numberComponent, numberData, activePage]);

  return (
    <p className={[styles.date, styles[`${numberComponent}`]].join(" ")}>
      {dateNumber}
    </p>
  );
};

export default DateNumber;
