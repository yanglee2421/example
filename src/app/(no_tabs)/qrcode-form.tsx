import { AppHeader } from "@/components/app-header";
import { useKeyboardHeight } from "@/hooks/keyboard";
import {
  Box,
  Column,
  Host,
  Icon,
  IconButton,
  RNHostView,
  Spacer,
  Surface,
  Text,
  OutlinedTextField as TextField,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import {
  align,
  background,
  fillMaxWidth,
  height,
  padding,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import React from "react";
import QRCode from "react-native-qrcode-svg";

export default function Page() {
  const [qrcodeVal, setQRCodeVal] = React.useState("");

  const keyboardHeight = useKeyboardHeight();
  const inputVal = useNativeState("");

  const kh = Math.max(keyboardHeight, 8);

  const handleValueChange = React.useCallback(
    (value: string) => {
      "worklet";
      inputVal.value = value;
    },
    [inputVal],
  );

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="QRCode" />
          <Spacer modifiers={[height(12)]} />
          <Box modifiers={[fillMaxWidth(), weight(1)]}>
            {qrcodeVal ? (
              <Box
                modifiers={[
                  align("topCenter"),
                  background("#fff"),
                  paddingAll(8),
                ]}
              >
                <RNHostView matchContents>
                  <QRCode value={qrcodeVal} size={256} />
                </RNHostView>
              </Box>
            ) : (
              <Column
                modifiers={[align("center")]}
                horizontalAlignment="center"
              >
                <Icon
                  source={require("@expo/material-symbols/water_loss.xml")}
                  size={128}
                />
                <Text style={{ fontSize: 24 }}>Empty</Text>
              </Column>
            )}
          </Box>
          <TextField
            value={inputVal}
            onValueChange={handleValueChange}
            modifiers={[padding(12, 0, 12, 0), fillMaxWidth()]}
          >
            <TextField.Label>
              <Text>QRCode Value</Text>
            </TextField.Label>
            <TextField.Placeholder>
              <Text>Placeholder</Text>
            </TextField.Placeholder>
            {/* <TextField.Prefix>
              <Text>prefix</Text>
            </TextField.Prefix>
            <TextField.Suffix>
              <Text>Suffix</Text>
            </TextField.Suffix> */}
            <TextField.SupportingText>
              <Text>Input here to creat qrcode</Text>
            </TextField.SupportingText>
            <TextField.LeadingIcon>
              <Icon source={require("@expo/material-symbols/qr_code.xml")} />
            </TextField.LeadingIcon>
            <TextField.TrailingIcon>
              <IconButton
                onClick={() => {
                  setQRCodeVal(inputVal.value);
                  inputVal.value = "";
                }}
              >
                <Icon
                  source={require("@expo/material-symbols/arrow_right_alt.xml")}
                />
              </IconButton>
            </TextField.TrailingIcon>
          </TextField>
          <Spacer modifiers={[height(kh)]} />
        </Column>
      </Surface>
    </Host>
  );
}
