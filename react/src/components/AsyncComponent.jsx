import React, { useState, useEffect } from 'react';

function AsyncComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = () => {
      new Promise((resolve) => {
        setTimeout(() => {
          resolve({ message: 'This is asynchronous data!' });
        }, 7000);
      })
        .then(response => {
          setData(response);
          setLoading(false);
        })
        .catch(error => {
          setError(error);
          setLoading(false);
        });
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>Async Programming Demo</h2>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && <p>Data: {data.message}</p>}
    </div>
  );
}

export default AsyncComponent;
