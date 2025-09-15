import GeneralButton from '@/components/ui/button'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { Dimensions, StyleSheet, Text, View } from 'react-native'

const slides = [
  { 
    url: require('@/assets/images/onboarding/banner1.webp'),
    title: "Welcome to Vazzel",
    description: "Showcase your store front as a vendor or fashion designer. Connect with customers, showcase your creativity, and grow your fashion business with our comprehensive platform.",
    buttonText: "Next"
  },
  { 
    url: require('@/assets/images/onboarding/banner2.webp'),
    title: "Take Measurements",
    description: "Use advanced AI Measurements for quick clothing fit guide.",
    buttonText: "Next"
  },
  { 
    url: require('@/assets/images/onboarding/banner3.webp'),
    title: "Start Shopping",
    description: "Make your fashion look more classy & charming",
    buttonText: "Get Started"
  },
]

export default function OnboardingScreen() {
  const [active, setActive] = useState(0)

  const handleNext = () => {
    if (active < slides.length - 1) {
      setActive(active + 1)
    } else {
      router.replace('/landing' as any)
    }
  }

  return (
    <View style={styles.container}>
      {/* Hero Image */}
      <Image source={slides[active].url} style={styles.heroImage} />

      {/* Gradient Overlay */}
      <LinearGradient
        colors={['#FBAE6B', '#F77BB6', '#A586FF', '#3E7EFF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.backgroundOverlay}
      />

      {/* Content Section */}
      <View style={styles.content}>
        <Text style={styles.title}>{slides[active].title}</Text>
        <Text style={styles.description}>{slides[active].description}</Text>

        {/* Dots Indicator */}
        <View style={styles.dotsContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                active === index && styles.activeDot
              ]}
            />
          ))}
        </View>

        {/* Button */}
        <GeneralButton text={slides[active].buttonText} onPress={handleNext} />
      </View>
    </View>
  )
}

const { width, height } = Dimensions.get("window")
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "#fff"
  },
  heroImage: {
    resizeMode: "contain",
    width: width,
    height: height * 0.55,
    top: 0,
    position: "absolute",
    zIndex: 50
  },
  backgroundOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height,
    opacity: 0.4,
  },
  content: {
    position: "absolute",
    bottom: "10%",
    width: "100%",
    paddingHorizontal: 24,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#000",
    textAlign: "center",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#444",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "transparent",
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: "#000"
  },
  activeDot: {
    width: 16,
    backgroundColor: "#000",
  },
})
