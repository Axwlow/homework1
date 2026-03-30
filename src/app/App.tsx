import { Provider } from 'react-redux';
import { ThemeProvider } from '../shared/lib/theme';
import { AppRouter } from './providers/router/AppRouter';
import { store } from './providers/store';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppRouter />
      </ThemeProvider>
    </Provider>
  );
}

export default App;