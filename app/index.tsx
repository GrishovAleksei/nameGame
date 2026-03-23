import { Button, Image, StyleSheet } from "react-native";
import { useCallback } from "react";
import { useRouter } from "expo-router";
import { useLayout } from "@/hooks/useLayout";
import { Colors } from "@/constants/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const landscape = require("../assets/images/logo_landscape.png");
const portrait = require("../assets/images/logo_portrait.png");

export default function MainScreen() {
  const router = useRouter();
  const { isLandscape } = useLayout();

  const imageSource = isLandscape ? landscape : portrait;

  const onPress = useCallback(() => {
    router.push("/game");
  }, [router]);

  return (
    <SafeAreaView
      style={[
        styles.container,
        isLandscape ? styles.landscape : styles.portrait,
      ]}
    >
      <Image
        source={imageSource}
        style={[
          styles.image,
          isLandscape ? styles.imageLandscape : styles.imagePortrait,
        ]}
        resizeMode="contain"
      />

      <Button
        title={"START GAME"}
        onPress={onPress}
        color={Colors.light.background}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundPrimary,
  },
  portrait: {
    justifyContent: "center",
    alignItems: "center",
  },
  landscape: {
    alignItems: "center",
    flexDirection: "row",
    gap: 24,
  },
  image: {
    maxWidth: "100%",
    maxHeight: "100%",
  },
  imagePortrait: {
    width: "100%",
  },
  imageLandscape: {
    height: "100%",
  },
});
