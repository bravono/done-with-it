import { View, StyleSheet, Image } from "react-native";

export default function ViewImageScreen() {
  return (
    <View style={style.container}>
      <View
        style={{
          backgroundColor: "tomato",
          height: 60,
          width: 60,
          position: "absolute",
          top: 50,
          left: 20,
        }}
      />
      <View
        style={{
          backgroundColor: "blue",
          height: 60,
          width: 60,
          position: "absolute",
          top: 50,
          right: 20,
        }}
      />
      <Image
        source={require("../assets/chair.jpg")}
        style={style.image}
        resizeMode="contain"
      />
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
