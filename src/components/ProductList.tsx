import React from 'react';
import styled from 'styled-components';
import {
  Container,
  Card,
  Heading,
  Text,
  Button,
  ButtonText,
  Image,
  Grid,
  GridItem,
} from './ui';
import { Product } from '../types/shared';

interface ProductListProps {
  products: Product[];
  onProductPress: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onProductPress }) => {
  return (
    <Container>
      <Heading>產品列表</Heading>
      <Grid>
        {products.map((product) => (
          <GridItem key={product.id}>
            <Card>
              <Image source={{ uri: product.images[0]?.url }} />
              <ProductInfo>
                <Text>{product.name}</Text>
                <PriceText>NT$ {product.price}</PriceText>
                <Button onPress={() => onProductPress(product)}>
                  <ButtonText>查看詳情</ButtonText>
                </Button>
              </ProductInfo>
            </Card>
          </GridItem>
        ))}
      </Grid>
    </Container>
  );
};

const ProductInfo = styled.div`
  padding: ${props => props.theme.spacing.md};
`;

const PriceText = styled(Text)`
  color: ${props => props.theme.colors.primary};
  font-weight: bold;
  margin-vertical: ${props => props.theme.spacing.sm};
`;

export default ProductList;