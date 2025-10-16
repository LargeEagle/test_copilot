import styled from "styled-components";
export * from './web';

// Platform compatibility layer
export const Platform = {
  OS: 'web',
  select: (options: { web?: any; native?: any }) => options.web || options.native,
};

// 主題定義
export const theme = {
  colors: {
    primary: '#007AFF',
    secondary: '#5856D6',
    success: '#34C759',
    danger: '#FF3B30',
    warning: '#FF9500',
    info: '#5856D6',
    light: '#F2F2F7',
    dark: '#1C1C1E',
    gray: '#8E8E93',
    background: '#FFFFFF',
    text: '#000000',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '16px',
    full: '9999px',
  },
  typography: {
    h1: {
      fontSize: '32px',
      fontWeight: 'bold',
    },
    h2: {
      fontSize: '24px',
      fontWeight: 'bold',
    },
    h3: {
      fontSize: '20px',
      fontWeight: 'bold',
    },
    body: {
      fontSize: '16px',
      fontWeight: 'normal',
    },
    small: {
      fontSize: '14px',
      fontWeight: 'normal',
    },
  },
};

// 基礎容器
export const Container = styled.div`
  padding: ${(props: any) => props.theme.spacing.md};
  background-color: ${(props: any) => props.theme.colors.background};
`;

// 文字組件
export const Text = styled.p`
  color: ${(props: any) => props.theme.colors.text};
  font-size: ${(props: any) => props.theme.typography.body.fontSize};
  margin: 0;
`;

export const Heading = styled(Text).attrs({ as: 'h1' })`
  font-size: ${(props: any) => props.theme.typography.h1.fontSize};
  font-weight: bold;
`;

// 按鈕組件
export const Button = styled.button`
  background-color: ${(props: any) => props.theme.colors.primary};
  padding: ${(props: any) => props.theme.spacing.md};
  border-radius: ${(props: any) => props.theme.borderRadius.md};
  border: none;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    opacity: 0.9;
  }
`;

export const ButtonText = styled.span`
  color: white;
  font-weight: bold;
`;

// 輸入框
export const Input = styled.input`
  border: 1px solid ${(props: any) => props.theme.colors.gray};
  border-radius: ${(props: any) => props.theme.borderRadius.md};
  padding: ${(props: any) => props.theme.spacing.md};
  font-size: ${(props: any) => props.theme.typography.body.fontSize};
  width: 100%;
  
  &:focus {
    outline: none;
    border-color: ${(props: any) => props.theme.colors.primary};
  }
`;

// 卡片
export const Card = styled.div`
  background-color: white;
  border-radius: ${(props: any) => props.theme.borderRadius.md};
  padding: ${(props: any) => props.theme.spacing.md};
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

// 網格容器
export const Grid = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  margin: -${(props: any) => props.theme.spacing.sm};
`;

export const GridItem = styled.div`
  flex: 1;
  min-width: 200px;
  margin: ${(props: any) => props.theme.spacing.sm};
`;

// 圖片
export const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: ${(props: any) => props.theme.borderRadius.md};
`;

// 分隔線
export const Divider = styled.hr`
  height: 1px;
  background-color: ${(props: any) => props.theme.colors.gray};
  border: none;
  margin: ${(props: any) => props.theme.spacing.md} 0;
`;

// 徽章
export const Badge = styled.span`
  background-color: ${(props: any) => props.theme.colors.primary};
  padding: ${(props: any) => props.theme.spacing.xs} ${(props: any) => props.theme.spacing.sm};
  border-radius: ${(props: any) => props.theme.borderRadius.full};
  display: inline-flex;
  align-items: center;
`;

export const BadgeText = styled.span`
  color: white;
  font-size: ${(props: any) => props.theme.typography.small.fontSize};
`;

// 列表
export const List = styled.ul`
  margin: ${(props: any) => props.theme.spacing.md} 0;
  padding: 0;
  list-style: none;
`;

export const ListItem = styled.li`
  display: flex;
  align-items: center;
  padding: ${(props: any) => props.theme.spacing.md};
  border-bottom: 1px solid ${(props: any) => props.theme.colors.gray};
`;

// 加載指示器容器
export const LoadingContainer = styled.div`  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
`;