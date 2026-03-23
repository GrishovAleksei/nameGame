import { Skeleton } from "moti/skeleton";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { StyleSheet, View } from "react-native";
import {
  AdaptiveGrid,
  AdaptiveGridRenderItemInfo,
} from "@/components/ui/adaptiveGrid";
import React, { useCallback } from "react";

const arr = [...new Array(6)];
export const GameSkeleton = () => {
  const theme = useColorScheme() ?? "light";

  const renderItem = useCallback(
    ({ size }: AdaptiveGridRenderItemInfo<any>) => (
      <Skeleton colorMode={theme} height={size} width={size} radius={12} />
    ),
    [theme],
  );

  return (
    <View style={styles.container}>
      <Skeleton colorMode={theme} height={32} width={300} />
      <AdaptiveGrid data={arr} renderItem={renderItem} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16,
    alignItems: "center",
  },
});
