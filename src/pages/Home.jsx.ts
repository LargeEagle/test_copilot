import React from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, SimpleGrid, Image, Heading, Text, Link, VStack } from '@chakra-ui/react'
import products from '../seed/products'

const svgFallback = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#777" font-size="24">Image unavailable</text></svg>`
)

function onImgError(e){
  if(!e?.currentTarget) return
  e.currentTarget.onerror = null
  e.currentTarget.src = svgFallback
}

export default function Home() {
  return (
    <Box>
      <Heading mb={8}>Products</Heading>
      <SimpleGrid columns={[1, 2, 3, 4]} spacing={6}>
        {products.map(p => (
          <VStack 
            key={p.id} 
            p={4} 
            borderWidth="1px" 
            borderRadius="lg"
            spacing={3}
            align="stretch"
          >
            <Image 
              src={p.image} 
              alt={p.name} 
              onError={onImgError}
              objectFit="cover"
              height="200px"
              borderRadius="md"
            />
            <Heading size="md">{p.name}</Heading>
            <Text fontSize="xl" fontWeight="bold">
              ${p.price.toFixed(2)}
            </Text>
            <Link 
              as={RouterLink} 
              to={`/product/${p.id}`}
              color="blue.500"
              _hover={{ textDecoration: 'none', color: 'blue.600' }}
            >
              View Details
            </Link>
          </VStack>
        ))}
      </SimpleGrid>
    </Box>
  )
}
