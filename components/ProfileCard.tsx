import React, { memo, useEffect, useRef } from "react";
import { TouchableHighlight, View, StyleSheet, Animated } from "react-native";
import { Image } from "expo-image";
import { IProfile } from "@/src/api";
import { RoundStatus } from "@/hooks/useGame";

type ProfileCardProps = {
  item: IProfile;
  size: number;
  status?: RoundStatus;
  onPress(item: IProfile): void;
};

export const ProfileCard = memo(
  ({ item, size, status, onPress }: ProfileCardProps) => {
    const overlayOpacity = useRef(new Animated.Value(0)).current;

    // console.log("[ProfileCard]");
    const onPressCard = () => onPress(item);

    const overlayColor = (() => {
      switch (status) {
        case "correct":
          return "rgba(0,200,0,0.35)";
        case "wrong":
          return "rgba(255,0,0,0.35)";
        default:
          return "transparent";
      }
    })();

    useEffect(() => {
      overlayOpacity.stopAnimation();
      overlayOpacity.setValue(0);

      if (status === "idle") return;

      Animated.sequence([
        Animated.timing(overlayOpacity, {
          toValue: 1,
          duration: 120,
          useNativeDriver: true,
        }),
        Animated.delay(250),
        Animated.timing(overlayOpacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();
    }, [status, overlayOpacity]);

    return (
      <TouchableHighlight
        onPress={onPressCard}
        underlayColor="gray"
        style={{ width: size, height: size }}
      >
        <View style={{ flex: 1 }}>
          <Image
            source={{ uri: item?.headshot?.url }}
            style={{ width: size, height: size }}
            contentFit="cover"
          />
          <Animated.View
            style={{
              ...StyleSheet.absoluteFillObject,
              backgroundColor: overlayColor,
              opacity: overlayOpacity,
            }}
          />
        </View>
      </TouchableHighlight>
    );
  },
);

ProfileCard.displayName = "ProfileCard";
