import React, { useState } from 'react';
import { Box, Flex, Heading, Text, Select, Slider, SliderFilledTrack, SliderThumb, SliderTrack } from "@chakra-ui/react";

function Card() {

    const [days, setDays] = useState(1)
    let count = days * 100

    return (
        <Flex borderRadius={['0px', '40px', '50px', '50px', '50px']} w="full"
            maxW="590px"
            bgColor="#F2F2F4"
            direction="column"
            px={['34px', '34px', '34px', '58px', '58px']}
            py="66px"
        >
            <Text textTransform="uppercase" color="#B8430F" fontWeight="700">
                planning a vacation?
            </Text>
            <Heading fontWeight="700" fontSize={['28px', '28px', '34', '40px', '40px']} my="30px" whiteSpace="pre-wrap" >
                Get a quote for
                pet boarding
            </Heading>
            <Flex direction="column" gridGap="20px" >
                <Box>
                    <Text as="span" fontSize="14px" textTransform="uppercase" >
                        your pet
                    </Text>
                    <Select aria-label="Your pet" borderRadius="50px" h="52px" placeholder="Select..." _focus={{

                        borderColor: '#ED6436',
                        boxShadow: `0 0 0 1px #ED6436`,
                    }}
                    >
                        <option value="cat">Cat</option>
                        <option value="dog">Dog</option>
                    </Select>
                </Box>
                <Box>
                    <Text as="span" fontSize="14px" textTransform="uppercase" >
                        service
                    </Text>
                    <Select aria-label="Service" borderRadius="50px" h="52px" placeholder="Select..." _focus={{

                        borderColor: '#ED6436',
                        boxShadow: `0 0 0 1px #ED6436`,
                    }}
                    >
                        <option value="bath">Bath</option>
                        <option value="grooming">Grooming</option>
                    </Select>
                </Box>
            </Flex>
            <Text as="span" textTransform="uppercase" my="16px" fontSize="14px" >number of days</Text>
            <Slider id="counterDays" max={10} aria-label="slider-ex-4" py="18px" defaultValue={1} onChange={(e) => setDays(e)} >
                <SliderTrack bg="#ED6436" h="10px" borderRadius="10px">
                    <SliderFilledTrack bg="#ED6436" />
                </SliderTrack>
                <SliderThumb aria-label="Number of days" boxSize={9} color="white" bgColor="#82C55B" >
                    {days}
                </SliderThumb>
            </Slider>
            <Text as="span" mt="30px" fontWeight="700" textTransform="uppercase" color="#B8430F" >total</Text>
            <Heading mt="10px" fontWeight="700" fontSize={['34px', '34px', '48px', '48px', '48px']} >
                $ {
                    count === 1000
                        ? '1,000'
                        : count
                }.00
            </Heading>
        </Flex >
    );
}

export default Card;