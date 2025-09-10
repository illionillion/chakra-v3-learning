"use client";

import { Button, Center, Container, HStack, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  return (
    <Container w="full" h="100dvh" as={Center}>
      <VStack>
        <Text>{count}</Text>
        <HStack>
          <Button onClick={() => setCount(count + 1)}>Increment</Button>
          <Button onClick={() => setCount(count - 1)}>Decrement</Button>
        </HStack>
      </VStack>
    </Container>
    
  );
}
