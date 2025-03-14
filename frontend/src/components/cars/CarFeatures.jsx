import React from 'react';
import { 
  Bluetooth, 
  Wifi, 
  Navigation, 
  Music, 
  AirVent,
  Radio,
  Users,
  Gauge,
  BatteryCharging
} from 'lucide-react';

const featureIcons = {
  bluetooth: Bluetooth,
  wifi: Wifi,
  gps: Navigation,
  music: Music,
  airConditioned: AirVent,
  radio: Radio,
  airbag: Users,
  cruiseControl: Gauge,
  charging: BatteryCharging
};

const CarFeatures = ({ features = {} }) => {
  // Skip rendering if features is null/undefined or empty
  if (!features || Object.keys(features).length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {Object.entries(features).map(([feature, enabled]) => {
        if (!enabled) return null;
        const FeatureIcon = featureIcons[feature];
        if (!FeatureIcon) return null;

        return (
          <div 
            key={feature}
            className="text-gray-600 flex items-center gap-1"
            title={feature.charAt(0).toUpperCase() + feature.slice(1)}
          >
            <FeatureIcon className="h-4 w-4" />
          </div>
        );
      })}
    </div>
  );
};

export default CarFeatures;
