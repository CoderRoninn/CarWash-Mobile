import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './src/localization';
import Login from './src/screens/Login';

const App = () => {
  return (
    // Provides safe area insets for the notch and system bars
    <SafeAreaProvider>
      {/* Dark status bar icons */}
      <StatusBar style="dark" />
      <Login />
    </SafeAreaProvider>
  );
};

export default App;
