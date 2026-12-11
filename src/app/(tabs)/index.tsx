import { AppHeader } from "@/components/app-header";
import {
  Button,
  Column,
  Host,
  RNHostView,
  Surface,
  Text,
  useMaterialColors,
} from "@expo/ui/jetpack-compose";
import {
  fillMaxWidth,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import Animated, { useSharedValue, withSpring } from "react-native-reanimated";

export default function HomeScreen() {
  const width = useSharedValue(100);
  const mColors = useMaterialColors();

  const handlePress = () => {
    width.value = withSpring(Math.random() * 200 + 50);
  };

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="Home" showBack={false} />
          <RNHostView modifiers={[weight(1)]}>
            <Animated.View
              style={{
                width,
                height: 100,
                backgroundColor: mColors.primary,
              }}
            />
          </RNHostView>
          <Button
            onClick={handlePress}
            modifiers={[fillMaxWidth(), paddingAll(12)]}
          >
            <Text>Click me</Text>
          </Button>
        </Column>
      </Surface>
    </Host>
  );
}
