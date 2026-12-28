"use client";

import { useEffect, useState } from "react";

export default function AboutClock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const kolkataTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);

      setTime(kolkataTime);
    };

    updateTime();

    const now = Date.now();
    const secondsUntilNextMinute = 60 - (Math.floor(now / 1000) % 60);
    const msUntilNextMinute = secondsUntilNextMinute * 1000 - (now % 1000);

    const timeout = setTimeout(() => {
      updateTime();

      const interval = setInterval(updateTime, 60000);

      return () => clearInterval(interval);
    }, msUntilNextMinute);

    return () => clearTimeout(timeout);
  }, []);

  return <>{time} IST</>;
}
