import { useState } from "react";

function FirstComponent() {
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    setClickCount(prev => prev + 1)
  };
  return (
    <>
      <button onClick={handleClick}>you clicked {clickCount} times</button>
    </>
  );
}

export default FirstComponent;
