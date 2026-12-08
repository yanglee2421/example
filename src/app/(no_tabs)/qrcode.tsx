import {
  Box,
  Button,
  Card,
  CircularProgressIndicator,
  Column,
  FloatingActionButton,
  Host,
  Icon,
  RNHostView,
  Row,
  SnackbarHost,
  SnackbarHostRef,
  Spacer,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  align,
  fillMaxSize,
  fillMaxWidth,
  height,
  padding,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import { useMutation } from "@tanstack/react-query";
import type { CameraType } from "expo-camera";
import { CameraView, useCameraPermissions } from "expo-camera";
import { setStringAsync } from "expo-clipboard";
import React from "react";

export default function Qrcode() {
  const [data, setData] = React.useState("");
  const [codeType, setCodeType] = React.useState("");
  const [facing, setFacing] = React.useState<CameraType>("back");

  const snackbarRef = React.useRef<SnackbarHostRef>(null);

  const [permission, requestPermission] = useCameraPermissions();

  const copy = useMutation<boolean, Error, string>({
    async mutationFn(data) {
      const ok = await setStringAsync(data);

      if (ok) {
        return ok;
      }

      throw new Error("copy failed");
    },
    networkMode: "offlineFirst",
  });

  const renderContent = () => {
    // Camera permissions are still loading.
    if (!permission) {
      return (
        <Column
          modifiers={[fillMaxWidth(), paddingAll(32)]}
          horizontalAlignment="center"
        >
          <CircularProgressIndicator />
        </Column>
      );
    }

    // Camera permissions are not granted yet.
    if (!permission.granted) {
      return (
        <Row
          horizontalAlignment="center"
          verticalAlignment="center"
          modifiers={[paddingAll(16)]}
        >
          <Card modifiers={[align("center")]}>
            <Column modifiers={[paddingAll(16)]}>
              <Text style={{ fontSize: 24 }}>Need Permission</Text>
              <Text style={{ fontSize: 16 }}>
                We need your permission to show the camera
              </Text>
              <Button onClick={requestPermission} modifiers={[fillMaxWidth()]}>
                <Text>grant permission</Text>
              </Button>
            </Column>
          </Card>
        </Row>
      );
    }

    if (data) {
      return (
        <Box modifiers={[fillMaxSize()]}>
          <Card modifiers={[align("center"), padding(16, 0, 16, 0)]}>
            <Column
              modifiers={[paddingAll(16)]}
              verticalArrangement={{ spacedBy: 8 }}
            >
              <Text style={{ fontSize: 24 }}>QR Code</Text>
              <Text style={{ fontSize: 14 }}>{"Code Data: " + data}</Text>
              <Text style={{ fontSize: 16 }}>{"Code Type: " + codeType}</Text>
              <Button
                modifiers={[fillMaxWidth()]}
                onClick={() => {
                  copy.mutate(data, {
                    onError(error) {
                      snackbarRef.current?.showSnackbar({
                        message: error.message,
                      });
                    },
                    onSuccess() {
                      snackbarRef.current?.showSnackbar({
                        message: "Copied!",
                      });
                    },
                  });
                }}
                enabled={!copy.isPending}
              >
                <Text>Copy</Text>
              </Button>
              <Button
                modifiers={[fillMaxWidth()]}
                onClick={() => {
                  setData("");
                }}
              >
                <Text>Continue</Text>
              </Button>
            </Column>
          </Card>
          <Box modifiers={[align("bottomCenter")]}>
            <SnackbarHost ref={snackbarRef} />
          </Box>
        </Box>
      );
    }

    const toggleCameraFacing = () => {
      setFacing((current) => (current === "back" ? "front" : "back"));
    };

    return (
      <>
        <RNHostView>
          <CameraView
            facing={facing}
            barcodeScannerSettings={{
              barcodeTypes: [
                "aztec",
                "ean13",
                "ean8",
                "qr",
                "pdf417",
                "upc_e",
                "datamatrix",
                "code39",
                "code93",
                "itf14",
                "codabar",
                "code128",
                "upc_a",
              ],
            }}
            onBarcodeScanned={(res) => {
              setData(res.data);
              setCodeType(res.type);
            }}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "flex-end",
              padding: 64,
            }}
          />
        </RNHostView>
        <Column horizontalAlignment="center">
          <Spacer modifiers={[weight(1)]} />
          <FloatingActionButton onClick={toggleCameraFacing}>
            <FloatingActionButton.Icon>
              <Icon source={require("@expo/material-symbols/camera.xml")} />
            </FloatingActionButton.Icon>
          </FloatingActionButton>
          <Spacer modifiers={[height(64)]} />
        </Column>
      </>
    );
  };

  return (
    <Host style={{ flex: 1 }}>
      <Surface>{renderContent()}</Surface>
    </Host>
  );
}
