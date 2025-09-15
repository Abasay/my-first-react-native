import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

interface ButtonProps {
  text: string
  onPress: () => void
}

export default function GeneralButton({ text, onPress }: ButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#000000",
    borderRadius: 40,
    paddingVertical: 12,
    paddingHorizontal: 16,
    width: "100%",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#000", // optional
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600", // makes it pop a bit more
    fontSize: 16,
  },
})
