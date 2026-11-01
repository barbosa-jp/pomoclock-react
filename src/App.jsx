import PlayIcon from './assets/images/icon-play.svg';
import PauseIcon from './assets/images/icon-pause.svg'
import MusicIcon from './assets/images/icon-music.svg';
import SettingIcon from './assets/images/icon-settings.svg';
import ReloadIcon from './assets/images/relaod-icon.svg';
import FloatWindowIcon from './assets/images/float-window-icon.svg';
import PlusIcon from './assets/images/icon-plus.svg';
import MinusIcon from './assets/images/icon-minus.svg';
import CloseIcon from './assets/images/icon-close.svg';
import PassIcon from './assets/images/icon-pass.svg';
import FireIcon  from './assets/images/icon-fire.svg';

import './App.css';
import { useState, useRef, useEffect, use } from 'react';
import { playSound } from 'react-sounds';
import { initTabSafeTimers } from '@vorthain/tab-safe-timers';
import { PictureInPicture } from 'popup-flutuante-react';

import Background from './components/Background';
import Timer from './components/Timer';

function App() {
  const [mode, setMode] = useState('Pomodoro');
  const [pomoCount, setPomoCount] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [autoStart, setAutoStart] = useState(true);
  const [selectedTheme, setSelectedTheme] = useState(['2E1C5B', '5E1C7B', 'C86272']);
  const [config, setConfig] = useState(false);
  const [timerPomo, setTimerPomo] = useState(25);
  const [timerSB, setTimerSB] = useState(5);
  const [timerLB, setTimerLB] = useState(15);
  const [key, setKey] = useState(0);

  const [floatingScreen, setFloatingScreen] = useState(false);

  useEffect(() => {
    initTabSafeTimers();
  }, [])

  useEffect(() => {
    getTimer(mode);
  }, [mode])

  const timers =[timerPomo, timerSB, timerLB];
  const modes = ['Pomodoro', 'Short Break', 'Long Break'];
  const themes = [
    ['2E1C5B', '5E1C7B', 'C86272'],
    ['0F133E', '1C7B75', '49964E'],
    ['390321', 'BF2856', 'D76B39'],
    ['0A6085', '96C6AE', 'FC57B2']
  ];

  function changeMode() {
    switch (mode) {
      case 'Pomodoro': 
        if (pomoCount < 1) {
          setPomoCount(pomoCount+1);
          setMode('Short Break');
        } else {
          setPomoCount(0);
          setMode('Long Break');
        }
        break;

      case 'Short Break':
        setMode('Pomodoro');
        break;

      case 'Long Break':
        setMode('Pomodoro');
        break;
    }
  }

  function changeOptionTimer(button, option) {
    const selectedEncontrado = button.className.indexOf('selected');
    if (selectedEncontrado === -1) {
      const allButtons = [...document.getElementsByClassName('button-timer')];
      allButtons.map((e) => e.className = 'button button-timer');
      button.className += ' selected';
      
      setMode(option);
      playSound('ui/panel_expand', {volume: 0.4});
      getTimer(option);
      setIsPaused(true);
    }
  }

  function getTimer(mode) {
    const index = modes.indexOf(mode);
    return timers[index];
  }

  function formatTimer(time) {
    if (time < 10) {
      return `0${time}`;
    }

    return time;
  }

  function reloadTimer(mode) {
    getTimer(mode);
    setIsPaused(true);
    setKey(key+1);
  }

  function getModeTimer(mode) {
    const index = modes.indexOf(mode);
    return timers[index];
  }

  function changeModeTimer(mode, timer) {
    const index = modes.indexOf(mode);
    let newTimers = timers;
    newTimers[index] = timer;
    return newTimers
  }

  return (
    <Background 
      mode={mode}
      theme={selectedTheme}
    >      
      <div className={`app`}>
        <header className="header">
          <h1>Pomoclock</h1>
        </header>
        <main className="main">
          <div className={`settings ${config ? 'activate' : ''}`}>
            <div className='setting'>
              <p className='title'>Minutes</p>
              <ul className='setting-list'>
                {
                  modes.map((mode) => {
                    return <li key={mode}>
                      <p className='sub-title'>{mode}</p>
                      <div className='mode-minute-setting'>
                        <button className='button' onClick={() => {
                          switch(mode) {
                            case 'Pomodoro':
                              setTimerPomo(v => v + 1);
                              break;
                            case 'Short Break':
                              setTimerSB(v => v + 1);
                              break;
                            default:
                              setTimerLB(v => v + 1);
                              break;
                          }
                        }}>
                          <img className='icon' src={PlusIcon}/>
                        </button>

                        <input type='number' value={getModeTimer(mode)} onChange={(e) => {
                          const value = Number(e.target.value) || 0;
                          switch(mode) {
                            case 'Pomodoro':
                              setTimerPomo(parseInt(value));
                              break;
                            case 'Short Break':
                              setTimerSB(value);
                              break;
                            default:
                              setTimerLB(value);
                              break;
                          }
                          e.target.value = value;
                        }}/>
                        <button className='button' onClick={() => {
                          switch(mode) {
                            case 'Pomodoro':
                              setTimerPomo(v => v - 1);
                              break;
                            case 'Short Break':
                              setTimerSB(v => v - 1);
                              break;
                            default:
                              setTimerLB(v => v - 1);
                              break;
                          }
                        }}>
                          <img className='icon' src={MinusIcon}/>
                        </button>
                      </div>
                    </li>
                  })
                }
              </ul>
            </div>
            <div className='setting auto-start'>
              <p className='title'>Auto Start</p>
              <button className={`button autostart-${autoStart}`} onClick={() => setAutoStart(!autoStart)}>
                <div className='button-circle'></div>
              </button>
            </div>
            <div className='setting'>
              <p className='title'>Theme</p>
              <div className='themes'>
                {
                  themes.map((theme) => <button key={theme} className={`button ${theme.toString() === selectedTheme.toString() ? 'selected' : ''}`} onClick={() => setSelectedTheme(theme)} style={{ backgroundImage: `linear-gradient(to bottom right, #${theme[0]}, #${theme[1]}, #${theme[2]}, #${theme[2]})`}}></button>)
                }
              </div>
            </div>
          </div>
          <div className={`pomodoro ${config || 'activate'}`}>
            <ul className="options-timer">
              {
                modes.map((option) => {
                  if (mode === option) {
                    return <li key={option}><button className='button button-timer selected' type='button' onClick={(e) => changeOptionTimer(e.target, option)}>{option}</button></li>
                  }
                  return <li key={option}><button className='button button-timer' type='button' onClick={(e) => changeOptionTimer(e.target, option)}>{option}</button></li>
                })
              } 
            </ul>
            <Timer 
              key={key}
              isPaused={isPaused} 
              defaultMinutes={getTimer(mode)}
              changeMode={changeMode}
            />
            <div className='buttons-timer'>
              <button className='button side-button' onClick={() => {
                playSound('ui/pop_close', {volume: 0.1});
                setFloatingScreen(!floatingScreen)
              }}>
                <img className='icon' src={FloatWindowIcon}/>
              </button>
              <button className='button button-start' type='button' onClick={() => {
                playSound(isPaused ? 'ui/success_bling' : 'ui/button_hard', {volume: 0.2});
                setIsPaused(!isPaused);
              }}>
                <img className='icon' src={isPaused ? PlayIcon : PauseIcon}/>{isPaused ? 'START' : 'PAUSE'}
              </button>
              <button className='button side-button' onClick={() => {
                playSound('ui/button_squishy', {volume: 0.1});
                reloadTimer(mode);
              }}>
                <img className='icon' src={ReloadIcon}/>
              </button>
            </div>
          </div>
        </main>
        <footer className="footer">
          <div className='option-side'>
              0
              <img src={FireIcon} alt="fire icon" />
          </div>
          <ul className='options'>
            <li><button className='button' onClick={() => {
              playSound('ui/item_select', {volume: 0.1});
              setConfig(!config);
            }}><img className='icon' src={config ? CloseIcon : SettingIcon} /></button></li>
            <li><button className='button'><img className='icon' src={MusicIcon} onClick={() => {}}/></button></li>
          </ul>
          <button className='button option-side disable'>
            0
            <img src={FireIcon} alt="fire icon" />
          </button>
        </footer>
        <PictureInPicture
          isOpen={floatingScreen}
          onClose={() => setFloatingScreen(false)}
          width='320'
          height='240'
        >
          <Background>
            <header className="header floating-header">
              <h1>{mode}</h1>
            </header>
            <Timer 
              key={key}
              isPaused={isPaused} 
              defaultMinutes={getTimer(mode)}
              changeMode={changeMode}
            />
            {/* <div className='timer floating-timer'>
              <div className='numbers floating-numbers'>
                <p className='minute'>{formatTimer(minutes)}</p>
                <img className='colon' src={ColonImage}/>
                <p className='seconds'>{formatTimer(seconds)}</p>
              </div>
              <svg className='circle floating-circle' width='100%' height='100%'>
                <circle className='circular-progress' cx='50%' cy='50%' r='46%' style={{strokeDasharray: 850, strokeDashoffset: `${850 - progressBar}`}}/>
                <circle className='circle-background' cx='50%' cy='50%' r='46%'/>
              </svg>
            </div> */}
            <div className='buttons-timer floating-button-timer'>
              <button className='button side-button' onClick={() => changeMode(mode)}>
                <img className='icon' src={PassIcon}/>
              </button>
              <button className='button side-button' type='button' onClick={() => setIsPaused(!isPaused)}>
              {
                isPaused ? 
                <img className='icon' src={PlayIcon}/>
                :
                <img className='icon' src={PauseIcon}/>
              }
              </button>
              <button className='button side-button' onClick={() => reloadTimer(mode)}>
                <img className='icon' src={ReloadIcon}/>
              </button>
            </div>
          </Background>
        </PictureInPicture>
      </div>
    </Background>
  );
}

export default App;
