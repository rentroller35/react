import React, { useState, useEffect } from 'react';

function HooksComponent() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prevCount => prevCount + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <h2>React Hooks Demo</h2>
      <p>Count: {count}</p>
    </div>
  );
}

export default HooksComponent;
