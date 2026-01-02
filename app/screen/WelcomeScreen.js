import { View, StyleSheet, Image, Text, ImageBackground } from "react-native";

import AppButton from "../components/AppButton";
import logoRed from "../assets/logo-red.png";
import background from "../assets/background.jpg";

  export default function WelcomeScreen() {
    return (
      <ImageBackground
        blurRadius={10}
        source={background}
        style={styles.background}
      >
        <View style={styles.logoContainer}>
          <Image source={logoRed} style={styles.logo} />
          <Text style={styles.tagline}>Sell What You Don't Need</Text>
        </View>
        <View style={styles.buttonContainer}>
          <AppButton title={"Login"} onPress={() => console.log("Login")} />
          <AppButton
            title={"Register"}
            onPress={() => console.log("Register")}
            color="secondary"
          />
        </View>
      </ImageBackground>
    );
  }

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  buttonContainer: {
    width: "80%",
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
  tagline: {
    fontSize: 20,
    fontWeight: 600,
  },
});
