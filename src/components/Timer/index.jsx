import ColonImage from '../../assets/images/colon-image.svg';

import './style.css';
import { useState, useRef, useEffect } from "react";

function Timer({isPaused, defaultMinutes, changeMode}) {
  const [minutes, setMinutes] = useState(defaultMinutes);
  const [seconds, setSeconds] = useState(0);
  const [progressBar, setProgressBar] = useState(850);

  useEffect(() => {
    setMinutes(defaultMinutes);
    setSeconds(0);
    setProgressBar(850);
  }, [defaultMinutes]);

  function useInterval(callback, delay) {
    const savedCallback = useRef();
  
    useEffect(() => {
      savedCallback.current = callback;
    }, [callback]);
  
    useEffect(() => {
      function tick() {
        savedCallback.current();
      }
      if (delay !== null) {
        let id = setInterval(tick, delay);
        return () => clearInterval(id);
      }
    }, [delay]);
  }
  useInterval(startTimer, 1000)

  function formatTimer(time) {
    if (time < 10) {
      return `0${time}`;
    }

    return time;
  }

  function startTimer() {
    if (!isPaused) {
        if (seconds - 1 < 0) {
          if (minutes-1 < 0) {
            changeMode();
            playSound('notification/completed');
          } else {
            setMinutes(minutes-1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
        
        changeProgressBar();
      }
  }
  
  function changeProgressBar() {
    const total = 850;
    const maxSeconds = defaultMinutes * 60;
    const percent = 100 / maxSeconds; 
    const currentProgress = progressBar - (total * percent/100);
    
    setProgressBar(currentProgress);
  }

  return (
    <div className='timer'>
      <div className='numbers'>
        <p className='minute'>{formatTimer(minutes)}</p>
        <img className='colon' src={ColonImage}/>
        <p className='seconds'>{formatTimer(seconds)}</p>
      </div>
      <svg className='circle' width='100%' height='100%'>
        <circle className='circular-progress' cx='50%' cy='50%' r='46%' style={{strokeDasharray: 850, strokeDashoffset: `${850 - progressBar}`}}/>
        <circle className='circle-background' cx='50%' cy='50%' r='46%'/>
      </svg>
    </div>
  )
}

export default Timer;