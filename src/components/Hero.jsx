import { useEffect, useRef } from "react";
import "./hero.css";

export default function Hero() {

  const carRef = useRef(null);
  const lettersRef = useRef([]);

  const text = "WELCOME ITZ FIZZ";

  useEffect(() => {

    const handleScroll = () => {

      const scroll = window.scrollY;

    
      if (carRef.current) {
        carRef.current.style.transform =      //CAR ANIMATION
          `translateX(${scroll * 1.2}px)`;
      }

      // LETTER ANIMATION
      lettersRef.current.forEach((letter, index) => {

        if (scroll > index * 40) {
          letter.style.opacity = 1;
        }

      });

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <div className="track">

      <div className="road">

        {/* Car */}

        <img
          src="/car.png"
          className="car"
          ref={carRef}
          alt="car"
        />

        {/* Headline */}

        <div className="value-add">

          {text.split("").map((letter, index) => (

            <span
              key={index}
              ref={(el) => (lettersRef.current[index] = el)}
              className="value-letter"
            >
              {letter}
            </span>

          ))}

        </div>

        {/* Top Boxes */}

        <div className="box box1">
          <span className="num">58%</span>
          Increase in pick up point use
        </div>

        <div className="box box2">
          <span className="num">27%</span>
          Increase in pick up point use
        </div>

        {/* Middle Boxes */}

        <div className="box box3">
          <span className="num">23%</span>
          Decreased in customer phone calls
        </div>

        <div className="box box4">
          <span className="num">40%</span>
          Decreased in customer phone calls
        </div>

      </div>

    </div>

  );

}










