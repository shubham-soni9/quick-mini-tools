import React, { useState, useEffect } from 'react';

interface ReactExampleProps {
  title?: string;
}

export default function ReactExample({ title = "React Component Example" }: ReactExampleProps) {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>This is a React component running in Astro!</p>
        
        <div className="flex items-center gap-4 my-4">
          <button className="btn btn-secondary" onClick={decrement}>-</button>
          <span className="text-2xl font-bold">{count}</span>
          <button className="btn btn-secondary" onClick={increment}>+</button>
        </div>
        
        <div className="form-control">
          <label className="label">
            <span className="label-text">Your Name</span>
          </label>
          <input 
            type="text" 
            placeholder="Enter your name" 
            className="input input-bordered"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        
        {name && (
          <div className="alert alert-info mt-4">
            <span>Hello, {name}! 👋</span>
          </div>
        )}
        
        <div className="text-sm text-gray-500 mt-4">
          Current time: {time.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
} 