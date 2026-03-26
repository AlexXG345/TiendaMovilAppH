import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tiendaonline.app',
  appName: 'tienda-online',
  webDir: 'www',
  server: {
    androidScheme: 'https',
    cleartext: true  
  }
};

export default config;
