import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Box, Grid, Image, Heading, Text, NumberInput, NumberInputField, NumberInputStepper, NumberIncrementStepper, NumberDecrementStepper, Button, VStack, Alert, AlertIcon } from '@chakra-ui/react'
import products from '../seed/products'

const svgFallback = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#777" font-size="24">Image unavailable</text></svg>`
)

function onImgError(e){
  if(!e?.currentTarget) return
  e.currentTarget.onerror = null
  e.currentTarget.src = svgFallback
}

export default function Product(){
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === Number(id))
  const [qty, setQty] = useState(1)

  if(!product) {
    return (
      <Alert status="error">
        <AlertIcon />
        Product not found
      </Alert>
    )
  }

  function addToCart(){
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existing = cart.find(i => i.id === product.id)
    if(existing) existing.qty += qty
    else cart.push({ id: product.id, qty })
    localStorage.setItem('cart', JSON.stringify(cart))
    navigate('/cart')
  }

  return (
    <Grid templateColumns={["1fr", "1fr", "repeat(2, 1fr)"]} gap={8}>
      <Box>
        <Image 
          src={product.image} 
          alt={product.name} 
          onError={onImgError}
          borderRadius="lg"
          objectFit="cover"
          width="100%"
        />
      </Box>
      <VStack align="stretch" spacing={4}>
        <Heading>{product.name}</Heading>
        <Text fontSize="2xl" fontWeight="bold" color="blue.500">
          ${product.price.toFixed(2)}
        </Text>
        <Text>{product.description}</Text>
        <Box>
          <Text mb={2}>Quantity:</Text>
          <NumberInput 
            value={qty} 
            min={1} 
            onChange={val => setQty(Number(val))}
            maxW={32}
          >
            <NumberInputField />
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberInput>
        </Box>
        <Button 
          onClick={addToCart}
          colorScheme="blue"
          size="lg"
        >
          Add to cart
        </Button>
      </VStack>
    </Grid>
  )
}
