import React, { ReactElement, useCallback, useState } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { useLayout } from "@/hooks/useLayout";
import { LayoutChangeEvent } from "react-native/Libraries/Types/CoreEventTypes";
import { Maybe } from "@/utils";

export type AdaptiveGridRenderItemInfo<ItemT> = {
  item: ItemT;
  index: number;
  size: number;
};

export type AdaptiveGridRenderItem<ItemT> = (
  info: AdaptiveGridRenderItemInfo<ItemT>,
) => ReactElement | null;

type AdaptiveGridProps<ItemT> = {
  data?: readonly ItemT[] | null;
  renderItem: AdaptiveGridRenderItem<ItemT>;
  keyExtractor?: ((item: ItemT, index: number) => string) | undefined;
  columnsPortrait?: number;
  columnsLandscape?: number;
  rowsPortrait?: number;
  rowsLandscape?: number;
  gap?: number;
  containerStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<Omit<ViewStyle, "gap">>;
};

export function AdaptiveGrid<ItemT>(props: AdaptiveGridProps<ItemT>) {
  const {
    data,
    renderItem,
    keyExtractor,
    columnsPortrait = 2,
    columnsLandscape = 3,
    rowsPortrait = 3,
    rowsLandscape = 2,
    gap = 12,
    containerStyle,
    contentContainerStyle,
  } = props;

  const { width, height, isLandscape } = useLayout();

  const [frameHeight, setFrameHeight] = useState<Maybe<number>>(undefined);
  const [frameWidth, setFrameWidth] = useState<Maybe<number>>(undefined);

  const columns = isLandscape ? columnsLandscape : columnsPortrait;

  const rows = isLandscape ? rowsLandscape : rowsPortrait;
  // - PADDING * 2
  const availableWidth = (frameWidth ?? width) - gap * (columns - 1);

  const availableHeight = (frameHeight ?? height) - gap * (rows - 1);

  const itemSize = Math.min(availableWidth / columns, availableHeight / rows);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    setFrameHeight(e.nativeEvent.layout.height);
    setFrameWidth(e.nativeEvent.layout.width);
  }, []);

  return (
    <View style={[styles.container, containerStyle]} onLayout={onLayout}>
      <View style={[styles.grid, contentContainerStyle, { gap }]}>
        {data?.map((item, index) => (
          <React.Fragment
            key={keyExtractor ? keyExtractor(item, index) : String(index)}
          >
            {renderItem({
              item,
              index,
              size: itemSize,
            })}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    justifyContent: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
});
