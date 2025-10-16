import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      success: string;
      danger: string;
      warning: string;
      info: string;
      light: string;
      dark: string;
      gray: string;
      background: string;
      text: string;
    };
    spacing: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
    borderRadius: {
      sm: string;
      md: string;
      lg: string;
      full: string;
    };
    typography: {
      h1: {
        fontSize: string;
        fontWeight: string;
      };
      h2: {
        fontSize: string;
        fontWeight: string;
      };
      h3: {
        fontSize: string;
        fontWeight: string;
      };
      body: {
        fontSize: string;
        fontWeight: string;
      };
      small: {
        fontSize: string;
        fontWeight: string;
      };
    };
  }
}