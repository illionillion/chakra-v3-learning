"use client";

import { Button, Center, Container, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  return (
    <Container w="full" h="100dvh" as={Center}>
      <VStack>
        <Button onClick={() => setCount(count + 1)}>Increment</Button>
        <Text>{count}</Text>
      </VStack>
    </Container>
    
  );
}
