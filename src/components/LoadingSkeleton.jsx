import React from 'react';

const SkeletonCard = ({ children, style = {} }) => (
  <div 
    className="glass-panel"
    style={{
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      minHeight: '400px',
      width: '100%',
      maxWidth: '400px',
      ...style
    }}
  >
    {children}
  </div>
);

const LoadingSkeleton = () => {
  return (
    <div style={{ width: '100%', marginTop: '2rem' }}>
      {/* Status Message */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p className="fetching-text" style={{ 
          fontSize: '1.1rem', 
          color: 'var(--text-muted)',
          fontWeight: '500',
          letterSpacing: '0.05em'
        }}>
          Fetching live atmospheric data...
        </p>
      </div>

      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'row', 
          flexWrap: 'wrap', 
          justifyContent: 'center', 
          gap: '2rem',
          alignItems: 'flex-start',
          paddingBottom: '4rem'
        }}
      >
        {/* WeatherCard Skeleton */}
        <SkeletonCard>
          <div className="skeleton" style={{ width: '60%', height: '2rem', marginBottom: '1rem' }} />
          <div style={{ display: 'flex', justifyContent: 'center', margin: '2rem 0' }}>
            <div className="skeleton skeleton-circle" style={{ width: '100px', height: '100px' }} />
          </div>
          <div className="skeleton" style={{ width: '100%', height: '3rem', marginTop: 'auto' }} />
          <div className="skeleton" style={{ width: '40%', height: '1rem' }} />
        </SkeletonCard>

        {/* DailyDetailsCard Skeleton */}
        <SkeletonCard>
          <div className="skeleton" style={{ width: '40%', height: '1.5rem', marginBottom: '1rem' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="skeleton" style={{ height: '80px' }} />
            <div className="skeleton" style={{ height: '80px' }} />
          </div>
          <div className="skeleton" style={{ width: '100%', height: '120px', marginTop: '1.5rem' }} />
        </SkeletonCard>

        {/* ForecastCard Skeleton */}
        <SkeletonCard style={{ maxWidth: '450px' }}>
          <div className="skeleton" style={{ width: '50%', height: '1.5rem', marginBottom: '1rem' }} />
          {[...Array(7)].map((_, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <div className="skeleton" style={{ width: '30%', height: '1rem' }} />
              <div className="skeleton" style={{ width: '20%', height: '1rem' }} />
              <div className="skeleton" style={{ width: '15%', height: '1rem' }} />
            </div>
          ))}
        </SkeletonCard>

        {/* SunDetailsCard Skeleton */}
        <SkeletonCard>
          <div className="skeleton" style={{ width: '40%', height: '1.5rem', marginBottom: '1rem' }} />
          <div 
            className="skeleton" 
            style={{ 
              width: '100%', 
              height: '140px', 
              borderRadius: '70px 70px 0 0',
              marginTop: '1.5rem',
              opacity: 0.3
            }} 
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
            <div className="skeleton" style={{ width: '30%', height: '2rem' }} />
            <div className="skeleton" style={{ width: '30%', height: '2rem' }} />
          </div>
        </SkeletonCard>

        {/* WeatherMapCard Skeleton (Wide) */}
        <SkeletonCard style={{ maxWidth: '920px', minHeight: '450px' }}>
          <div className="skeleton" style={{ width: '40%', height: '2rem', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ width: '100%', flex: 1, borderRadius: '16px' }} />
        </SkeletonCard>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
