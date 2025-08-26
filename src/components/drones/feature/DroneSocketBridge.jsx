import { useEffect } from 'react';
import useDroneStore from '../../../services/droneStore';
import { getSocket } from '../../../services/socket';

export default function DroneSocketBridge() {
  const { updateDrones, setConnectionStatus } = useDroneStore();

  useEffect(() => {
    const socket = getSocket();

    const handleConnect = () => {
      console.log('Connected to socket server');
      setConnectionStatus(true);
    };

    const handleDisconnect = () => {
      console.log('Disconnected from socket server');
      setConnectionStatus(false);
    };

    const handleMessage = (data) => {
      updateDrones(data);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('message', handleMessage);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('message', handleMessage);
    };
  }, [updateDrones, setConnectionStatus]);

  return null; // This component doesn't render anything
}
