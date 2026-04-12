import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";

export const ContainerScroll = ({ titleComponent, children }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleDimensions = () => {
    return isMobile ? [0.7, 0.9] : [1.05, 1];
  };

  const rotateRaw = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scaleRaw = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translateRaw = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Desktop: smooth spring, Mobile/Tablet: snappy spring (removes jitter without lag)
  const desktopSpring = { stiffness: 300, damping: 40, mass: 0.5 };
  const mobileSpring = { stiffness: 500, damping: 50, mass: 0.3 };
  const springConfig = isMobile ? mobileSpring : desktopSpring;

  const rotate = useSpring(rotateRaw, springConfig);
  const scale = useSpring(scaleRaw, springConfig);
  const translate = useSpring(translateRaw, springConfig);

  return (
    <div
      className="h-[60rem] sm:h-[68rem] md:h-[76rem] lg:h-[80rem] flex items-start justify-center relative p-2 md:p-10"
      ref={containerRef}
    >
      <div
        className="pt-16 md:pt-28 w-full relative max-w-6xl mx-auto"
        style={{
          perspective: "1000px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="max-w-5xl mx-auto text-center"
    >
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({ rotate, scale, children }) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      className="max-w-5xl -mt-[70px] md:mt-8 mx-auto h-[34rem] sm:h-[38rem] md:h-[36.5rem] lg:h-[40.5rem] w-full border-4 border-[#6C6C6C] p-2 md:p-4 bg-[#222222] rounded-[30px] shadow-2xl"
    >
      <div className="h-full w-full overflow-hidden rounded-2xl bg-white">
        {children}
      </div>
    </motion.div>
  );
};
