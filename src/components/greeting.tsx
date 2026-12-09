"use client";

import { useEffect, useState } from "react";

// "Good morning / afternoon / evening" based on the visitor's own clock.
export function Greeting({ className }: { className?: string }) {
  const [text, setText] = useState("Hello there");

  useEffect(() => {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) setText("Good morning");
    else if (h >= 12 && h < 18) setText("Good afternoon");
    else if (h >= 18 && h < 23) setText("Good evening");
    else setText("Up late?");
  }, []);

  return <p className={className}>{text}</p>;
}
