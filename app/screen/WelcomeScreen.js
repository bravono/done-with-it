import { View, StyleSheet, Image, Text, ImageBackground } from "react-native";

export default function WelcomeScreen() {
  return (
    <ImageBackground
      source={require("../assets/background.jpg")}
      style={styles.background}
    >
      <View style={styles.logoContainer}>
        <Image source={require("../assets/logo-red.png")} style={styles.logo} />
        <Text>Sell What You Don't Need</Text>
      </View>
      <View style={styles.loginButton} />
      <View style={styles.registerButton} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  loginButton: {
    backgroundColor: "tomato",
    height: 70,
    width: "100%",
  },
  logo: {
    height: 100,
    width: 100,
    marginBottom: 10,
  },
  logoContainer: {
    position: "absolute",
    alignItems: "center",
    top: 50,
  },
  registerButton: {
    backgroundColor: "gold",
    height: 70,
    width: "100%",
  },
});
