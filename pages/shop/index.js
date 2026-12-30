import Head from "next/head";
import React, { useState } from 'react';
import { Box, Flex, Text, Select } from "@chakra-ui/react";
import Card from '@components/shop/Card';
import ShoppingCarIcon from '@icons/ShoppingCarIcon';
import { nanoid } from 'nanoid';
import Btn from '@components/Btn'
import ShoppingCart from '@components/shop/ShoppingCart';
import products from '../../database/data';

const petFood = Object.values(products)
const categories = ['beef', 'fish', 'food', 'rewards']


export default function Shop() {

    const [data, setData] = useState({
        sortingData: "",
        productsInTheCart: [],
    })

    const [isOpen, setOpen] = useState(false)

    function handleChange(e) {
        setData({ ...data, sortingData: e.target.value })
    }

    function handleClick() {
        if (isOpen) {
            setOpen(false)
        } else {
            setOpen(true)
        }
    }

    const filteredData = petFood.filter(e => data.sortingData !== "" ? e.categorie === data.sortingData : e);

    return (
        <>
        <Head>
                <title>Pet food shop | Kasam&apos;s House</title>
                <meta name="description" content="Shop dog and cat food and treats at Kasam's House. Filter by category and add products to your cart." />
                <meta property="og:title" content="Pet food shop | Kasam's House" />
                <meta property="og:description" content="Shop dog and cat food and treats at Kasam's House. Filter by category and add products to your cart." />
            </Head>
        <Flex
            py="100px"
            justifyContent="center"
            direction="column"
            alignItems="center"
            px={['16px', '16px', '16px', '78px', '78px']}
            gridGap="40px"
        >
            <Flex
                justifyContent="space-between"
                flexDirection={['column-reverse', 'column-reverse', 'column-reverse', 'row', 'row']}
                alignItems="center"
                gridGap="20px"
                w="full"
            >
                <Box w={['200px', '200px', '300px', '300px', '300px']} >
                    <Select aria-label="Filter by category"
                        onChange={handleChange}
                        textTransform="capitalize"
                        borderRadius="50px" h="52px"
                        placeholder={`Sort by ${data.sortingData}`}
                        _focus={{

                            borderColor: '#ED6436',
                            boxShadow: `0 0 0 1px #ED6436`,
                        }}
                    >
                        {
                            categories.map(e => <Text as="option" key={nanoid()} textTransform="capitalize" value={e}>Sort by {e}</Text>)
                        }
                    </Select>
                </Box>
                <Flex justifyContent="center" alignItems="center" position="relative" onClick={handleClick} >
                    <Btn
                        ariaLabel="Open shopping cart"
                        p={'12px'}
                        title={<ShoppingCarIcon />}
                        change={true}
                        colorHover={'#ed6436'}
                        color={'white'}
                        width={'46px'}
                        height={'46px'}
                    />
                    {
                        data.productsInTheCart.length !== 0
                            ? <Flex position="absolute"
                                top="-6px" right="-29px"
                                bgColor="#ed6436"
                                borderRadius="full"
                                h="30px" w="30px"
                                color="white"
                                justifyContent="center"
                                alignItems="center"
                            >
                                {data.productsInTheCart.length}
                            </Flex>
                            : ""
                    }
                </Flex>
                <ShoppingCart isOpen={isOpen} setData={setData} oldStateData={data}  data={data.productsInTheCart} handleClick={handleClick} />
            </Flex>
            <Flex
                gridGap="36px"
                alignItems="center"
                flexWrap="wrap"
                justifyContent="center"
            >
                {
                    filteredData.map(e => <Card setData={setData} oldStateData={data} key={e.id} data={e} />)
                }
            </Flex>
        </Flex>
        </>
    );
}
