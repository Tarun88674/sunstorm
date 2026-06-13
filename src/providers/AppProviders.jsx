import { ApolloProvider } from '@apollo/client/react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { apolloClient } from '../lib/apolloClient';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1976d2',
    },
    background: {
      default: '#020818',
      paper: '#061021',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", system-ui, sans-serif',
  },
});

export default function AppProviders({ children }) {
  return (
    <ApolloProvider client={apolloClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ApolloProvider>
  );
}
