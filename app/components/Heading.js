import React from "react";
import { Text } from "react-native";

function Heading({ children }) {
  return <Text style={styles.text}>{children}</Text>;
}

export default Heading;

const styles = StyleSheet.create({
  text: {
    fontSize: 50,
    fontWeight: 900,
  },
});
