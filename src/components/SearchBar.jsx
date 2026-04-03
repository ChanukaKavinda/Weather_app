import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md relative mb-8 z-10">
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          width: '100%'
        }}
      >
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search for a city..."
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '9999px',
            color: 'white',
            padding: '18px 48px 16px 24px',
            fontSize: '1.1rem',
            width: '100%',
            outline: 'none',
            boxShadow: '0 4px 30px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease',
            margin: '10px'
          }}
          onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px rgba(157, 78, 221, 0.5)'}
          onBlur={(e) => e.target.style.boxShadow = '0 4px 30px rgba(0,0,0,0.1)'}
        />
        <button
          type="submit"
          style={{
            position: 'absolute',
            right: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'rgba(255, 255, 255, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 15
          }}
          onMouseOver={(e) => e.currentTarget.style.color = 'white'}
          onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'}
        >
          <Search size={22} />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
