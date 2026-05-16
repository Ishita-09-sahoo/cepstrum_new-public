import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  InphaseImg,
  InplaceImg,
  InplexImg,
  InspireImg,
  PapermanImg,
} from "../images/images.js";
import "../styles/Initiatives.css";

const Initiatives = () => {
  const initiatives = [
    {
      title: "Inphase",
      description:
        "Annual departmental magazine of the Department of EEE, IIT Guwahati curated by Cepstrum.",
      image: InphaseImg,
    },
    {
      title: "Inplace",
      description:
        "This series features articles by sophomores of the EEE department, chronicling their experiences at various conferences and contests as well as their adventures in exploring new fields and domains like Finance, Competitive Programming and Machine Learning.",
      image: InplaceImg,
    },
    {
      title: "Paperman",
      description:
        "Paperman offers a comprehensive repository of past question papers and study resources for first-year and B.Tech courses from the Department of EEE. Your ultimate academic support hub!",
      image: PapermanImg,
    },
    {
      title: "Inspire",
      description:
        "Inspire feature interviews with current researchers, offering valuable insights into the research world. These interviews motivate students to pursue research careers, empowering them to embark on their own remarkable research journeys.",
      image: InspireImg,
    },
    {
      title: "Inplex",
      description:
        "Your one-stop resource for a valuable head start in internship and placement preparation. Gain insights from seniors who share their experiences and preparation journeys, giving you a competitive edge as you embark on your internship journey.",
      image: InplexImg,
    },
  ];

  const slidesRef = useRef([]);
  const prefixRef = useRef(null);
  const initiativeRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const slides = slidesRef.current;
    let currentSlideIndex = 0;
    let isAnimating = false;

    const elements = [
      { ref: prefixRef, delay: 0 },
      { ref: titleRef, delay: 0.1 },
      { ref: initiativeRef, delay: 0.2 },
    ];

    // Initial setup
    slides.forEach((slide, idx) => {
      if (idx !== 0) {
        const img = slide.querySelector("img");
        gsap.set(img, { scale: 2, top: "4em" });
      }
    });

    const getTargetNumberY = (index) => -(index * 30);
    const getTargetTitleY = (index) => -(index * 60);
    const getTargetDescriptionY = (index) => -(index * 140);

    const showSlide = (index) => {
      if (isAnimating) return;
      isAnimating = true;

      const slide = slides[index];
      const img = slide.querySelector("img");

      const targetNumberY = getTargetNumberY(index);
      const targetTitleY = getTargetTitleY(index);
      const targetDescriptionY = getTargetDescriptionY(index);

      gsap.to(prefixRef.current, {
        y: targetNumberY,
        duration: 2,
        ease: "power4.inOut",
      });

      gsap.to(titleRef.current, {
        y: targetTitleY,
        duration: 2,
        ease: "power4.inOut",
        delay: 0.1,
      });

      gsap.to(initiativeRef.current, {
        y: targetDescriptionY,
        duration: 2,
        ease: "power4.inOut",
        delay: 0.2,
      });

      gsap.to(img, {
        scale: 1,
        top: "0%",
        duration: 2,
        ease: "power3.inOut",
      });

      gsap.to(
        slide,
        {
          clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
          duration: 2,
          ease: "power4.inOut",
          onComplete: () => {
            isAnimating = false;
            currentSlideIndex = index;
          },
        },
        "<",
      );
    };

    showSlide(0);

    const hideSlide = (index) => {
      if (isAnimating) return;
      isAnimating = true;

      const slide = slides[index];
      const img = slide.querySelector("img");

      const targetTitleY = getTargetTitleY(index - 1);
      const targetNumberY = getTargetNumberY(index - 1);
      const targetDescriptionY = getTargetDescriptionY(index - 1);

      gsap.to(prefixRef.current, {
        y: targetNumberY,
        duration: 2,
        ease: "power4.inOut",
      });

      gsap.to(titleRef.current, {
        y: targetTitleY,
        duration: 2,
        ease: "power4.inOut",
        delay: 0.1,
      });

      gsap.to(initiativeRef.current, {
        y: targetDescriptionY,
        duration: 2,
        ease: "power4.inOut",
        delay: 0.2,
      });

      gsap.to(img, {
        scale: 2,
        top: "4em",
        duration: 2,
        ease: "power3.inOut",
      });

      gsap.to(
        slide,
        {
          clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
          duration: 2,
          ease: "power4.inOut",
          onComplete: () => {
            isAnimating = false;
            currentSlideIndex = index - 1;
          },
        },
        "<",
      );
    };

    const handleWheel = (e) => {
      if (isAnimating) return;

      if (e.deltaY > 0 && currentSlideIndex < slides.length - 1) {
        showSlide(currentSlideIndex + 1);
        // currentSlideIndex++;
      } else if (e.deltaY < 0 && currentSlideIndex > 0) {
        hideSlide(currentSlideIndex);
        // currentSlideIndex--;
      }
    };

    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <>
      <div className="slider-content">
        <div className="slide-number">
          <div className="prefix" ref={prefixRef}>
            <div>1</div>
            <div>2</div>
            <div>3</div>
            <div>4</div>
            <div>5</div>
          </div>
          <div className="postfix">
            <span>/</span> 5
          </div>
        </div>

        <div className="initiative-title">
          <div className="title-items" ref={titleRef}>
            {initiatives.map((item, i) => (
              <div className="title-item" key={i}>
                {item.title}
              </div>
            ))}
          </div>
        </div>

        <div className="initiative-text">
          <div className="initiative-items" ref={initiativeRef}>
            {initiatives.map((item, i) => (
              <div className="initiative-item" key={i}>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="slider">
        {initiatives.map((item, idx) => (
          <div
            key={idx}
            className="slide"
            ref={(el) => (slidesRef.current[idx] = el)}
          >
            <img src={item.image} alt={item.title} />
          </div>
        ))}
        <div style={{ height: "400vh" }} />
      </div>
    </>
  );
};

export default Initiatives;
