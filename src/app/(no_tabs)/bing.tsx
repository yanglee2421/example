import { fetchCnBingImage } from "@/api/bing_com";
import { AppHeader } from "@/components/app-header";
import { useLocaleDate } from "@/hooks/useLocaleDate";
import { useLocaleTime } from "@/hooks/useLocaleTime";
import { downloadFile } from "@/lib/expo";
import { nativeConfirm } from "@/lib/react-native";
import {
  Box,
  Card,
  CircularProgressIndicator,
  Column,
  Host,
  Image,
  LazyColumn,
  PullToRefreshBox,
  Spacer,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  clickable,
  clip,
  fillMaxWidth,
  height,
  padding,
  paddingAll,
  Shapes,
} from "@expo/ui/jetpack-compose/modifiers";
import { useQuery } from "@tanstack/react-query";
import { openBrowserAsync } from "expo-web-browser";
import React from "react";
import { Linking } from "react-native";
import { t } from "try";

export default function Bing() {
  const query = useQuery(fetchCnBingImage({ format: "js", idx: 0, n: 8 }));
  const date = useLocaleDate();
  const time = useLocaleTime();

  const hanldeImagePress = async (url: string) => {
    const [] = await t(async () => {
      await downloadFile(url);
      await nativeConfirm("Download ?", "Download image");
    });
  };

  const renderBingImage = () => {
    if (query.isPending) {
      return (
        <Box
          modifiers={[fillMaxWidth(), paddingAll(32)]}
          contentAlignment="center"
        >
          <CircularProgressIndicator />
        </Box>
      );
    }

    if (query.isError) {
      return (
        <Card modifiers={[fillMaxWidth(), paddingAll(12)]}>
          <Column modifiers={[paddingAll(12)]}>
            <Text style={{ fontSize: 20 }}>Error</Text>
            <Text style={{ fontSize: 14 }}>{query.error?.message}</Text>
          </Column>
        </Card>
      );
    }

    const list = query.data.images;

    if (list.length === 0) {
      return (
        <Card modifiers={[fillMaxWidth(), paddingAll(12)]}>
          <Column modifiers={[paddingAll(12)]}>
            <Text style={{ fontSize: 20 }}>Empty</Text>
            <Text style={{ fontSize: 14 }}>No Data Found</Text>
          </Column>
        </Card>
      );
    }

    return list.map((item) => {
      return (
        <React.Fragment key={item.url}>
          <Box
            modifiers={[
              padding(12, 0, 12, 0),
              clickable(async () => {
                const [ok] = await t(async () => {
                  await openBrowserAsync(item.copyrightlink, {
                    enableBarCollapsing: true,
                    enableDefaultShareMenuItem: true,
                    createTask: false,
                  });
                });

                if (ok) return;

                Linking.openURL(item.copyrightlink);
              }),
            ]}
          >
            <Image
              source={{ uri: `https://cn.bing.com${item.url}` }}
              modifiers={[clip(Shapes.RoundedCorner(12)), height(218)]}
              contentScale="fillHeight"
            />
            <Column
              modifiers={[paddingAll(16)]}
              verticalArrangement={{ spacedBy: 12 }}
            >
              <Text style={{ fontSize: 20 }} color={"#fff"}>
                {item.title}
              </Text>
              <Text style={{ fontSize: 16 }} color={"#fff"}>
                {item.copyright}
              </Text>
            </Column>
          </Box>
        </React.Fragment>
      );
    });
  };

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="Bing" />
          <PullToRefreshBox
            onRefresh={async () => {
              await query.refetch();
            }}
            isRefreshing={query.isRefetching}
            contentAlignment="topCenter"
          >
            <LazyColumn verticalArrangement={{ spacedBy: 12 }}>
              <Spacer />
              <Card modifiers={[fillMaxWidth(), padding(12, 0, 12, 0)]}>
                <Column
                  modifiers={[paddingAll(16)]}
                  verticalArrangement={{ spacedBy: 4 }}
                >
                  <Text style={{ fontSize: 20 }}>{time}</Text>
                  <Text style={{ fontSize: 16 }}>{date}</Text>
                </Column>
              </Card>
              {renderBingImage()}
              <Spacer />
            </LazyColumn>
          </PullToRefreshBox>
        </Column>
      </Surface>
    </Host>
  );
}
