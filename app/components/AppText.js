import { Text, Platform, StyleSheet } from "react-native";

export default function AppText({ children, style, ...otherProps }) {
  return (
    <Text style={[styles.text, style]} {...otherProps}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
    fontSize: 18,
  },
});
