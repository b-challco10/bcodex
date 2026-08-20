"use client";
import { useEffect, useRef, useState } from "react";
export default function useIntersection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);
  return {
    ref,
    isVisible,
  };
}
