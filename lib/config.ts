import devConfig from '../dev.config.json';

export interface PresetConfig {
  names: string;
  finalMessage: string;
  theme: {
    primary: string;
    accent: string;
    muted: string;
  };
}

export function loadConfig(): PresetConfig {
  return devConfig as PresetConfig;
}

export function getStepCount(config: PresetConfig): number {
  return 7;
}
