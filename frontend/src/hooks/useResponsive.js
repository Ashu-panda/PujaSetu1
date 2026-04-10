import { useEffect, useState } from "react";

const useResponsive = () => {
  const isClient = typeof window !== "undefined";
  const [width, setWidth] = useState(isClient ? window.innerWidth : 1024);

  useEffect(() => {
    if (!isClient) return;

    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isClient]);

  return {
    width,
    isMobile: width <= 768,
    isTablet: width > 768 && width <= 1024,
    isSmallDesktop: width > 1024 && width <= 1280,
  };
};

export default useResponsive;
