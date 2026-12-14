import { AppHeader } from "@/components/app-header";
import { Button, Column, Host, Surface, Text } from "@expo/ui/jetpack-compose";
import { fillMaxWidth } from "@expo/ui/jetpack-compose/modifiers";
import { scanFromURLAsync } from "expo-camera";
import {
  launchCameraAsync,
  launchImageLibraryAsync,
  useCameraPermissions,
  useMediaLibraryPermissions,
} from "expo-image-picker";

export default function Page() {
  const [xx, requestMediaLibraryPermissions] = useMediaLibraryPermissions();
  const [xxx, requestCameraPermissions] = useCameraPermissions();

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="QRCode Picker" />
          <Column>
            <Button
              modifiers={[fillMaxWidth()]}
              onClick={async () => {
                const result = await launchCameraAsync({});
              }}
            >
              <Text>Pick from camera</Text>
            </Button>
            <Button
              modifiers={[fillMaxWidth()]}
              onClick={async () => {
                const result = await launchImageLibraryAsync({
                  mediaTypes: ["images", "livePhotos", "videos"],
                  allowsEditing: true,
                });

                if (result.canceled) {
                  return;
                }

                const url = result.assets.at(0)?.uri;

                if (typeof url !== "string") {
                  return;
                }

                const xx = await scanFromURLAsync(url);

                console.log(xx);
              }}
            >
              <Text>Pick from media library</Text>
            </Button>
          </Column>
        </Column>
      </Surface>
    </Host>
  );
}
