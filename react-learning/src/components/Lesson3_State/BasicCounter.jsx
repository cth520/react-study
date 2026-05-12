// src/components/BasicCounter.jsx
import { useState } from 'react';

function BasicCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-demo">
      <button
        className="btn btn-primary"
        onClick={() => setCount(count - 1)}
      >
        - 减少
      </button>
      <span className="counter-value">{count}</span>
      <button
        className="btn btn-primary"
        onClick={() => setCount(count + 1)}
      >
        + 增加
      </button>
    </div>
  );
}

export default BasicCounter;