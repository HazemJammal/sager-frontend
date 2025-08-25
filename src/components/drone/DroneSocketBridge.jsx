import { useEffect } from 'react';
import { on, connect, disconnect } from '../../services/socket';
import useDroneStore from '../../services/droneStore';

// Establishes a single socket connection app-wide and feeds the store.
export default function DroneSocketBridge() {
  const { updateDrones, setConnectionStatus } = useDroneStore();

  useEffect(() => {
    connect();
    const unsubMsg = on('message', updateDrones);
    const unsubConn = on('connect', () => setConnectionStatus(true));
    const unsubDisc = on('disconnect', () => setConnectionStatus(false));

    return () => {
      unsubMsg();
      unsubConn();
      unsubDisc();
      disconnect();
      setConnectionStatus(false);
    };
  }, [updateDrones, setConnectionStatus]);

  return null;
}


