import { AppNavigator } from "./src/navigations/main.navigator";
import { AuthProvider } from "./src/provider/auth";
import { FrappeProvider } from './src/provider/backend'

export default function App() {
  return (
    <AuthProvider>
      <FrappeProvider>
        <AppNavigator />
      </FrappeProvider>
    </AuthProvider>
  );
}

