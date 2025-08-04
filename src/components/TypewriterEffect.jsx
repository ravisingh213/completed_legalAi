import React, { useState, useEffect } from "react";

const TypewriterEffect = ({ texts, chatContainerRef, speed = 5 }) => {
  const [text, setText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (isComplete) return;

    let currentIndex = 0;
    const currentText = "   " +texts[0]; // Only use the first text since we want it once

    const typeText = () => {
      if (currentIndex < currentText.length - 1) {
        setText((prev) => prev + currentText[currentIndex]);
        currentIndex = currentIndex + 1;
        setTimeout(typeText, speed);
      } else {
        setIsComplete(true);
      }
    };

    typeText();

    // Cleanup
    return () => clearTimeout(typeText);
  }, []); // Empty dependency array means it runs once on mount

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [text]);

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: text }}></div>
      {/* <span className={isComplete ? "hidden" : ""}>|</span> */}
    </>
  );
};

export default TypewriterEffect;





