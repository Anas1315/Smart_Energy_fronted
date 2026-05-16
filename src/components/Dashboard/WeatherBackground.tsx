import { useMemo } from 'react';
import { useAppSelector } from '../../store';
import type { WeatherState } from '../../types/energy.types';
import { getWeatherState } from '../../utils/formatters';

function SunnyAnimation() {
  return (
    <>
      <div className="sun-anim" />
      <div className="solar-panel-container">
        <div className="solar-panel">
          <div className="solar-panel-grid" />
        </div>
      </div>
      <div className="ray-falling" />
      <div className="ray-falling" />
      <div className="ray-falling" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <div
          key={deg}
          className="sun-ray"
          style={{ transform: `rotate(${deg}deg) translateX(100px)`, width: '150px' }}
        />
      ))}
    </>
  );
}

function CloudyAnimation() {
  return (
    <>
      <div className="cloud-anim cloud-anim-1" />
      <div className="cloud-anim cloud-anim-2" />
      <div className="cloud-anim cloud-anim-3" />
      <div className="weak-sun" />
      <div className="wind-line" />
      <div className="wind-line" />
      <div className="wind-line" />
      <div className="wind-line" />
      <div className="solar-panel-container">
        <div className="solar-panel">
          <div className="solar-panel-grid" />
        </div>
      </div>
    </>
  );
}

function DarkAnimation() {
  return (
    <>
      <div className="dark-cloud dark-cloud-1" />
      <div className="dark-cloud dark-cloud-2" />
      <div className="dark-cloud dark-cloud-3" />
      <div className="lightning">⚡</div>
      <div className="lightning">⚡</div>
      <div className="rain-drop" />
      <div className="rain-drop" />
      <div className="rain-drop" />
      <div className="rain-drop" />
      <div className="rain-drop" />
      <div className="rain-drop" />
      <div className="solar-panel-container">
        <div className="solar-panel" style={{ opacity: 0.3 }}>
          <div className="solar-panel-grid" />
        </div>
      </div>
    </>
  );
}

function NightAnimation() {
  return (
    <>
      <div className="moon-anim">
        <div className="moon-crater moon-crater-1" />
        <div className="moon-crater moon-crater-2" />
        <div className="moon-crater moon-crater-3" />
      </div>
      <div className="stars-container">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className={`star star-${i + 1}`} />
        ))}
      </div>
      <div className="shooting-star" />
      <div className="nebula" />
      <div className="solar-panel-container">
        <div className="solar-panel" style={{ opacity: 0.2 }}>
          <div className="solar-panel-grid" />
        </div>
      </div>
    </>
  );
}

const animationMap: Record<WeatherState, React.FC> = {
  sunny: SunnyAnimation,
  cloudy: CloudyAnimation,
  dark: DarkAnimation,
  night: NightAnimation,
};

export default function WeatherBackground() {
  const { isDayTime, ldrValue } = useAppSelector((s) => s.espData);
  const systemStatus = useAppSelector((s) => s.systemStatus);

  const weatherState = useMemo(
    () => getWeatherState(isDayTime, ldrValue),
    [isDayTime, ldrValue]
  );

  const showWeather = systemStatus.status === 'normal' || systemStatus.status === 'solar';
  const AnimComponent = animationMap[weatherState];

  if (!showWeather) return null;

  return (
    <div className={`weather-animation-container ${weatherState} active`}>
      <AnimComponent />
    </div>
  );
}
