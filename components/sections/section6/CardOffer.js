import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import Stack from "../../Stack";
import HouseDogIcon from '@icons/HouseDogIcon';
import bgImage from '../../../resources/images/image-background.webp';
import React from 'react';
import useNearViewport from "../../useNearViewport";

function CardOffer({ data }) {
    const [bgRef, isNear] = useNearViewport();
    return (
        <Flex
            bgPosition="bottom"
            px="44px"
            direction="column"
            ref={bgRef}
            backgroundImage={isNear ? `url(${bgImage.src})` : undefined}
            color="white"
            py="52px"
            borderRadius="30px"
            zIndex="2"
            w="full"
            minW={['296px', '340px', '340px', '340px', '340px']}
            alignItems={['center', 'center', 'center', 'flex-start', 'flex-start']}
            textAlign={['center', 'center', 'center', 'left', 'left']}
        >
            <Stack mb="24px" >
                <Text as="span" textTransform="uppercase" fontWeight="700" >pet care</Text>
                <Heading fontWeight="700" fontSize="38px" >
                    {
                        data.time !== 1
                            ? `${data.time} Days`
                            : `${data.time} Day`
                    }
                </Heading>
            </Stack>
            <Box w="80px" h="80px" >
                <HouseDogIcon />
            </Box>
            <Stack
                mt="24px"
                justifyContent="space-between"
                gridGap="4px"
            >
                {
                    data.services.map(e => <Text key={e.id} >
                        {e.sevice}
                    </Text>)
                }
            </Stack>
            <Flex fontWeight="700" fontSize="48px" mt="44px"  >
                <Text as="span" fontSize="24px">$</Text>
                <Text as="span" mt="-12px" >{data.price}</Text>
            </Flex>

        </Flex>
    );
}

export default CardOffer;