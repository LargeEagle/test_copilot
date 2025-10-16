import React from 'react';
import styled, { useTheme } from 'styled-components';
import placeholderImage from '../assets/placeholder.svg';
import {
  Container,
  Grid,
  GridItem,
  Heading,
  Card,
  Image,
  Text,
  LoadingContainer,
} from '../components/ui';
import { Product } from '../types/shared';
import Carousel from '../components/Carousel';
import products from '../seed/products';
import { theme } from '../components/ui';

// Featured products for carousel
const featuredProducts = products.map(product => ({
  url: product.image || placeholderImage,
  alt: product.name
}))

// 樣式組件定義
const PageContainer = styled(Container)`
  flex: 1;
  background-color: ${props => props.theme.colors.background};
`;

const CarouselContainer = styled.div`
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const ProductsContainer = styled.div`
  padding: ${props => props.theme.spacing.lg};
`;

const SectionHeading = styled(Heading)`
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const ProductGrid = styled(Grid)`
  margin-top: ${props => props.theme.spacing.lg};
`;

const ProductCard = styled(Card)`
  height: 100%;
`;

const ProductImage = styled(Image)`
  height: 200px;
  border-top-left-radius: ${props => props.theme.borderRadius.md};
  border-top-right-radius: ${props => props.theme.borderRadius.md};
`;

const ProductInfo = styled.div`
  padding: ${props => props.theme.spacing.md};
`;

const ProductName = styled(Text)`
  font-size: 16px;
  font-weight: 500;
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const PriceText = styled(Text)`
  color: ${props => props.theme.colors.primary};
  font-size: 18px;
  font-weight: bold;
  margin-top: ${props => props.theme.spacing.xs};
`;

const Home: React.FC = () => {
  const theme = useTheme();
  
  return (
    <PageContainer>
      <CarouselContainer>
        <Carousel items={featuredProducts} height={500} />
      </CarouselContainer>

      <ProductsContainer>
        <SectionHeading>精選商品</SectionHeading>
        <ProductGrid>
          {products.map((product) => (
            <GridItem key={product.id}>
              <ProductCard>
                <ProductImage 
                  src={product.image || placeholderImage}
                  alt={product.name}
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.src = placeholderImage;
                  }}
                />
                <ProductInfo>
                  <ProductName>{product.name}</ProductName>
                  <PriceText>NT$ {product.price.toLocaleString()}</PriceText>
                </ProductInfo>
              </ProductCard>
            </GridItem>
          ))}
        </ProductGrid>
      </ProductsContainer>
    </PageContainer>
  );
};

export default Home;