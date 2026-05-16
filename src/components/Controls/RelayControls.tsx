import { useAppSelector } from '../../store';
import { useCommands } from '../../hooks/useCommands';
import { Zap, Cpu, Play, Square } from 'lucide-react';

export default function RelayControls() {
  const data = useAppSelector((s) => s.espData);
  const { toggleWapdaRelay, toggleHeavyLoad, toggleWapdaAutoMode, toggleHeavyLoadAutoMode } = useCommands();

  return (
    <div className="controls-container">
      {/* WAPDA Relay */}
      <div className="control-panel">
        <div className="panel-header">
          <Zap size={28} className="panel-icon" />
          <div>
            <h3>WAPDA Relay</h3>
            <p>Grid Power Controller</p>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={data.wapdaAutoMode}
              onChange={(e) => toggleWapdaAutoMode(e.target.checked)}
            />
            <span className="toggle-slider" />
            <span>Auto</span>
          </label>
        </div>
        <div className="panel-body">
          <div className={`relay-status ${data.wapdaRelayState ? 'on' : 'off'}`}>
            <span className="relay-status-icon">{data.wapdaRelayState ? '🟢' : '🔴'}</span>
            <span>{data.wapdaRelayState ? 'ON' : 'OFF'}</span>
          </div>
          <div className="button-group">
            <button
              className="btn-primary"
              disabled={data.wapdaAutoMode}
              onClick={() => toggleWapdaRelay(true)}
            >
              <Play size={16} /> Turn ON
            </button>
            <button
              className="btn-danger"
              disabled={data.wapdaAutoMode}
              onClick={() => toggleWapdaRelay(false)}
            >
              <Square size={16} /> Turn OFF
            </button>
          </div>
        </div>
      </div>

      {/* Heavy Load Relay */}
      <div className="control-panel">
        <div className="panel-header">
          <Cpu size={28} className="panel-icon" />
          <div>
            <h3>Heavy Load Relay</h3>
            <p>High Power Equipment</p>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={data.heavyLoadAutoMode}
              onChange={(e) => toggleHeavyLoadAutoMode(e.target.checked)}
            />
            <span className="toggle-slider" />
            <span>Auto</span>
          </label>
        </div>
        <div className="panel-body">
          <div className={`relay-status ${data.heavyLoadState ? 'on' : 'off'}`}>
            <span className="relay-status-icon">{data.heavyLoadState ? '🟢' : '🔴'}</span>
            <span>{data.heavyLoadState ? 'ON' : 'OFF'}</span>
          </div>
          <div className="button-group">
            <button
              className="btn-primary"
              disabled={data.heavyLoadAutoMode}
              onClick={() => toggleHeavyLoad(true)}
            >
              <Play size={16} /> Turn ON
            </button>
            <button
              className="btn-danger"
              disabled={data.heavyLoadAutoMode}
              onClick={() => toggleHeavyLoad(false)}
            >
              <Square size={16} /> Turn OFF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
