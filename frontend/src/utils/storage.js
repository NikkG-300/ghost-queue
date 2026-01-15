export const getDeviceId = () => {
  let deviceId = localStorage.getItem('ghost_queue_device_id');
  
  if (!deviceId) {
    deviceId = `device_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('ghost_queue_device_id', deviceId);
  }
  
  return deviceId;
};