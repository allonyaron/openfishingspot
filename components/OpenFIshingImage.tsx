import { Image, useWindowDimensions } from "react-native";

export function OpenFishingImage() {
  const { width } = useWindowDimensions();

  const imageSize = Math.min(width / 1.5, 400);

  return (
    <Image
      source={require("@/assets/newopenfishing.png")}
      style={{ width: imageSize, height: imageSize }}
    />
  );
}
