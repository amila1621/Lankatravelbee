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
  BatteryCharging,
  Briefcase,
  Usb
} from 'lucide-react';

// Map feature keys from API to icons and labels
const featureIconsMap = {
  bluetooth: { icon: Bluetooth, label: 'Bluetooth' },
  wifi: { icon: Wifi, label: 'WiFi' },
  gps: { icon: Navigation, label: 'GPS' },
  player: { icon: Music, label: 'Music Player' },
  ac: { icon: AirVent, label: 'A/C' },
  radio: { icon: Radio, label: 'Radio' },
  airbag: { icon: Users, label: 'Airbags' },
  cruise_control: { icon: Gauge, label: 'Cruise Control' },
  charging: { icon: BatteryCharging, label: 'Charging' },
  luggage_space: { icon: Briefcase, label: 'Luggage Space' },
  usb: { icon: Usb, label: 'USB' }
};

const CarFeatures = ({ features = {}, showLabels = false, compact = false, className = '' }) => {
  // Skip rendering if features is null/undefined or empty
  if (!features || Object.keys(features).length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap ${compact ? 'gap-2' : 'gap-3'} ${className}`}>
      {Object.entries(features).map(([feature, enabled]) => {
        if (!enabled) return null;
        
        const featureConfig = featureIconsMap[feature];
        if (!featureConfig) return null;
        
        const { icon: IconComponent, label } = featureConfig;
        
        return (
          <div 
            key={feature}
            className="text-gray-600 flex items-center gap-1 bg-gray-100 p-1 rounded-md"
            title={feature.replace(/_/g, ' ').split(' ').map(word => 
              word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
          >
            <IconComponent className={`${compact ? 'h-3 w-3' : 'h-4 w-4'}`} />
            {showLabels && <span className="text-xs">{label}</span>}
          </div>
        );
      })}
    </div>
  );
};

export default CarFeatures;
