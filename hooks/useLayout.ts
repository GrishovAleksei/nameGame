import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const useLayout = () => {
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isLandscape = height < width;

  return { isLandscape, height, width, insets };
};
