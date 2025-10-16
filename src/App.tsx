import React, { useState } from 'react'
import { Routes, Route, Link as RouterLink } from 'react-router-dom'
import styled, { ThemeProvider } from 'styled-components'
import { Container, Button } from './components/ui'
import Home from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
import { theme } from './components/ui'

const Header = styled.header`
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${props => props.theme.colors.gray};
`;

const StyledLink = styled(RouterLink)`
  font-size: ${props => props.theme.typography.h2.fontSize};
  font-weight: bold;
  text-decoration: none;
  color: ${props => props.theme.colors.text};
`;

const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(false)
  const toggleTheme = () => setIsDark(!isDark)
  return (
    <Button onClick={toggleTheme}>
      {isDark ? '☀️' : '🌙'}
    </Button>
  )
}

const MainLayout = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(false)
  
  return (
    <ThemeProvider theme={theme}>
      <MainLayout>
        <Header>
          <StyledLink to="/">React Shop</StyledLink>
          <nav>
            <StyledLink to="/cart" style={{ marginLeft: '1rem' }}>Cart</StyledLink>
            <ThemeToggle />
          </nav>
        </Header>
        <Container style={{ flex: 1, padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </Container>
        <footer style={{ 
          padding: '1rem', 
          textAlign: 'center',
          borderTop: '1px solid #eee'
        }}>
          © React Shop
        </footer>
      </MainLayout>
    </ThemeProvider>
  )
}

export default App