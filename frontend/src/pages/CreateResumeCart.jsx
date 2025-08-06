import React from 'react';
import { Link } from 'react-router-dom';

function CreateResumeCard({ onCreate }) {
  return (
    <>
    <div
      onClick={onCreate}
      style={{
        border: '2px dashed #4A90E2',
        borderRadius: '12px',
        width: '200px',
        height: '180px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        color: '#4A90E2',
        fontSize: '18px',
        fontWeight: '600',
        userSelect: 'none',
        transition: 'background-color 0.3s ease',
      }}
      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#E6F0FA')}
      onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
    >
        <Link to="/temp2">
      <div style={{ fontSize: '64px', lineHeight: '64px' }}>+</div>
      <div>Create New Resume</div>
      </Link>
     
    </div>
    <div
      onClick={onCreate}
      style={{
        border: '2px dashed #4A90E2',
        borderRadius: '12px',
        width: '200px',
        height: '180px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        color: '#4A90E2',
        fontSize: '18px',
        fontWeight: '600',
        userSelect: 'none',
        transition: 'background-color 0.3s ease',
      }}
      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#E6F0FA')}
      onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
    >
        <Link to="/temp1">
      <div style={{ fontSize: '64px', lineHeight: '64px' }}>+</div>
      <div>Create New Resume</div>
      </Link>
     
    </div>
    </>
  );
}

export default CreateResumeCard;
