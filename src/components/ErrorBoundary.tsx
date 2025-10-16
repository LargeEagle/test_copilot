import React, { Component, ErrorInfo } from 'react';
import { Box, Heading, Text, Button } from '@chakra-ui/react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('錯誤邊界捕獲到錯誤:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <Box p={4} textAlign="center">
          <Heading mb={4}>發生了一些問題</Heading>
          <Text mb={4}>{this.state.error?.message}</Text>
          <Button
            colorScheme="blue"
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            重試
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}