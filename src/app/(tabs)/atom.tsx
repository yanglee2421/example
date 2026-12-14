import { AppHeader } from "@/components/app-header";
import { useLocaleDate } from "@/hooks/use-locale-date";
import { useLocaleTime } from "@/hooks/use-locale-time";
import * as consts from "@/lib/constants";
import {
  Box,
  Button,
  Card,
  Column,
  Host,
  Icon,
  RNHostView,
  Row,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  align,
  fillMaxWidth,
  height,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import { queryOptions, useQuery } from "@tanstack/react-query";
import * as fs from "expo-file-system";
import { useRouter } from "expo-router";
import React from "react";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { firstValueFrom, timer } from "rxjs";

const fetchDatabaseSize = () => {
  return queryOptions({
    queryKey: ["fetchDatabaseSize", consts.databaseName],
    async queryFn() {
      await firstValueFrom(timer(200));
      const file = new fs.File(
        fs.Paths.document,
        `SQLite/${consts.databaseName}`,
      );

      return file.size || 0;
    },
    networkMode: "offlineFirst",
  });
};

const duration = 1000 * 1.6;
const easing = Easing.linear;

export default function Page() {
  const databaseSize = useQuery(fetchDatabaseSize());
  const date = useLocaleDate();
  const time = useLocaleTime();
  const router = useRouter();
  const sv = useSharedValue<number>(0);

  React.useEffect(() => {
    sv.value = withRepeat(withTiming(1, { duration, easing }), -1);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${sv.value * 360}deg` }],
  }));

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="Atom" showBack={false} />
          <Column
            modifiers={[paddingAll(12)]}
            verticalArrangement={{ spacedBy: 12 }}
          >
            <Card modifiers={[fillMaxWidth()]}>
              <Column
                modifiers={[paddingAll(12)]}
                verticalArrangement={{ spacedBy: 6 }}
              >
                <Text style={{ fontSize: 24 }}>{time}</Text>
                <Text style={{ fontSize: 16 }}>{date}</Text>
              </Column>
            </Card>
            <Card modifiers={[fillMaxWidth()]}>
              <Text modifiers={[paddingAll(12)]}>
                {databaseSize.data?.toString()}
              </Text>
            </Card>
            <Row horizontalArrangement={{ spacedBy: 6 }}>
              <Button
                modifiers={[weight(1), height(40)]}
                onClick={() => {
                  router.push("/qrcode-picker");
                }}
              >
                <Row
                  horizontalArrangement={{ spacedBy: 6 }}
                  horizontalAlignment="center"
                >
                  <Icon
                    source={require("@expo/material-symbols/ads_click.xml")}
                    size={16}
                  />
                  <Text>Favorite</Text>
                </Row>
              </Button>
              <Button
                modifiers={[weight(1), height(40)]}
                onClick={() => {
                  router.push("/qrcode-form");
                }}
              >
                <Row
                  horizontalArrangement={{ spacedBy: 6 }}
                  horizontalAlignment="center"
                >
                  <Icon
                    source={require("@expo/material-symbols/ads_click.xml")}
                    size={16}
                  />
                  <Text>Favorite</Text>
                </Row>
              </Button>
            </Row>
            <Box modifiers={[weight(1), fillMaxWidth()]}>
              <RNHostView modifiers={[align("center")]} matchContents>
                <Animated.View style={[animatedStyle]}>
                  <Host matchContents>
                    <Icon
                      source={require("@expo/material-symbols/progress_activity.xml")}
                      size={64}
                    />
                  </Host>
                </Animated.View>
              </RNHostView>
            </Box>
          </Column>
        </Column>
      </Surface>
    </Host>
  );
}
