import { useState, useEffect } from 'react';
import './style.css';
 
 function Background({children, mode, theme}) {
    const [bgPosition, setBgPosition] = useState(setBackground(mode));

    useEffect(() => {
      changeBackground(mode);
    }, [mode]);

    const linearGradient = `linear-gradient(to bottom right, #${theme[0]}, #${theme[1]}, #${theme[2]}, #${theme[2]})`;

    function setBackground(mode) {
      switch (mode) {
        case 'Pomodoro': 
          return '100%';
        
        case 'Short Break': 
          return '0%';
        
        default: 
          return '50%';
      }
    }

    function changeBackground(mode) {
      switch (mode) {
        case 'Pomodoro': 
          setBgPosition('0%');
          break;
        
        case 'Short Break': 
          setBgPosition('50%');
          break;
        
        default: 
          setBgPosition('100%')
      }
    }

    return (
      <div 
        className='background'
        style={{ 
          backgroundPosition: `${bgPosition} 50%`,
            backgroundImage: `${linearGradient}`
         }}
      >
        {children}
      </div>
    )
  }

  export default Background;