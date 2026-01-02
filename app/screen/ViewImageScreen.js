import { View, StyleSheet, Image } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import colors from "../config/colors";
import chair from "../assets/chair.jpg";

export default function ViewImageScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.closeIcon}>
        <MaterialCommunityIcons name={"close"} color={colors.white} size={50} />
      </View>
      <View style={styles.deleteIcon}>
        <MaterialCommunityIcons
          name={"trash-can-outline"}
          color={colors.white}
          size={50}
        />
      </View>
      <Image source={chair} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  closeIcon: {
    position: "absolute",
    top: 40,
    left: 30,
    backgroundColor: colors.primary,
  },
  container: {
    flex: 1,
  },
  deleteIcon: {
    position: "absolute",
    top: 40,
    right: 30,
    backgroundColor: colors.secondary,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
});
