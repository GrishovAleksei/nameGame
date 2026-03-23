import { Animated, StyleSheet } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { IUseGame, useGame } from "@/hooks/useGame";
import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import { ProfilesApi } from "@/src/api/Profiles/ProfilesApi";
import { useAsyncRequest } from "@/hooks/useAsyncRequest";
import { Stack } from "expo-router";
import { useLayout } from "@/hooks/useLayout";
import {
  AdaptiveGrid,
  AdaptiveGridRenderItemInfo,
} from "@/components/ui/adaptiveGrid";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { IGetProfilesResponse, IProfile } from "@/src/api";
import { GameSkeleton } from "@/components/GameSkeleton";
import { ProfileCard } from "@/components/ProfileCard";

export default function GameScreen() {
  const { data, loading } = useAsyncRequest<IGetProfilesResponse>(
    ProfilesApi.getProfiles,
  );
  const {
    currentRound,
    stats,
    checkTheAnswer,
    nextRound,
    roundStatus,
    selectedId,
    currentMode,
  } = useGame(data, "practice", 10);

  if (loading) {
    return <GameSkeleton />;
  }

  return (
    <SafeAreaView edges={["right", "bottom", "left"]} style={styles.container}>
      <Stack.Screen options={{ title: currentMode() }} />
      <GameContent
        currentRound={currentRound}
        stats={stats}
        selectedId={selectedId}
        roundStatus={roundStatus}
        nextRound={nextRound}
        checkTheAnswer={checkTheAnswer}
      />
    </SafeAreaView>
  );
}

const GameContent = memo(
  ({
    currentRound,
    selectedId,
    roundStatus,
    checkTheAnswer,
    nextRound,
  }: Pick<
    IUseGame,
    | "currentRound"
    | "checkTheAnswer"
    | "roundStatus"
    | "selectedId"
    | "nextRound"
  >) => {
    // const [isReady, setIsReady] = useState(false);
    const { isLandscape } = useLayout();
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      // console.log("[GameContent] :: LOADING");
      let cancelled = false;
      // setIsReady(false);
      opacity.setValue(0);

      if (!currentRound?.options) return;

      const load = async () => {
        try {
          await Promise.allSettled(
            currentRound?.options.map((item) =>
              Image.prefetch(item?.headshot?.url ?? ""),
            ),
          );
        } catch (error) {
          console.warn("Failed to load images", error);
        } finally {
          if (!cancelled) {
            // setIsReady(true);
            Animated.timing(opacity, {
              toValue: 1,
              duration: 250,
              useNativeDriver: true,
            }).start();
          }
        }
      };

      load().then();

      return () => {
        cancelled = true;
      };
    }, [currentRound, opacity]);

    const handlePress = useCallback(
      async (item: IProfile) => {
        const result = checkTheAnswer(item);
        if (result === "correct") {
          setTimeout(() => {
            nextRound();
          }, 200);
        }
      },
      [checkTheAnswer, nextRound],
    );

    const renderItem = useCallback(
      ({ item, size }: AdaptiveGridRenderItemInfo<IProfile>) => {
        const status = selectedId === item?.id ? roundStatus : undefined;

        return (
          <ProfileCard
            item={item}
            size={size}
            onPress={handlePress}
            status={status}
          />
        );
      },
      [handlePress, roundStatus, selectedId],
    );

    return (
      <Animated.View
        style={[
          styles.contentContainer,
          isLandscape && styles.contentContainerLandscape,
          { opacity },
        ]}
      >
        <ThemedText type={"title"} style={{ marginRight: 16 }}>
          {currentRound?.correct.firstName} {currentRound?.correct.lastName}
        </ThemedText>
        <AdaptiveGrid
          data={currentRound?.options}
          renderItem={renderItem}
          keyExtractor={(item: IProfile, index) => `${item?.id ?? index}`}
        />
      </Animated.View>
    );
  },
);

GameContent.displayName = "GameContent";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  contentContainer: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    margin: 16,
  },
  contentContainerLandscape: {
    flexDirection: "row",
  },
});
