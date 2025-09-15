import { ProductAPI } from '@/apis/product-api';
import { product } from '@/types/product';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function FeaturedProducts() {
     const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [featuredProducts, setFeaturedProducts] = useState<product[]>([]);

    
    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                setLoading(true);
                const productAPI = new ProductAPI();

                // First try to get featured products
                let results = await productAPI.getFeaturedProducts();
                let products = results?.data?.docs || [];

                // If we have less than 6 featured products, get additional recent products
                if (products.length < 6) {
                    const additionalResults = await productAPI.getProducts({
                        where: { status: { equals: 'published' } },
                        sort: '-createdAt',
                        limit: 6 - products.length + 10, // Get extra to filter out duplicates
                    });

                    const recentProducts = additionalResults?.data?.docs || [];

                    // Filter out products that are already featured to avoid duplicates
                    const featuredIds = products.map((p) => p.id);
                    const additionalProducts = recentProducts
                        .filter((p) => !featuredIds.includes(p.id))
                        .slice(0, 6 - products.length);

                    products = [...products, ...additionalProducts];
                }

                // Limit to 6 products total
                setFeaturedProducts(products.slice(0, 6));
                setLoading(false);
            } catch (err) {
                console.error('Error fetching featured products:', err);
                setError(true);
                setLoading(false);
            }
        };

        fetchFeaturedProducts();
    }, []);

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    if (error) return  <Text>An Error Occurred</Text>
    if (loading) return  null
  return (
    <View>
      <View className="mb-0 md:mb-0 mt-4 pl-4">
                        <Text className="font-bold text-3xl md:text-4xl lg:text-5xl mb-0 md:mb-3 bg-gradient-to-r from-red-950 to-red-800 dark:from-red-400 dark:to-red-600 bg-clip-text text-transparent">
                            Featured Products
                        </Text>
                      
                       
                    </View>
    </View>
  )
}