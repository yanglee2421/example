import { fetchHistoryGet } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useLocaleDate } from "@/hooks/useLocaleDate";
import { useLocaleTime } from "@/hooks/useLocaleTime";
import { useStorageStore } from "@/hooks/useStorageStore";
import {
  Box,
  Card,
  CircularProgressIndicator,
  Column,
  Host,
  Icon,
  IconButton,
  LazyColumn,
  PullToRefreshBox,
  Row,
  Spacer,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  fillMaxWidth,
  padding,
  paddingAll,
  weight,
  width,
} from "@expo/ui/jetpack-compose/modifiers";
import { useQuery } from "@tanstack/react-query";
import { openBrowserAsync } from "expo-web-browser";
import React from "react";
import { Linking } from "react-native";
import { t } from "try";

export default function Page() {
  const fetcher = fetchHistoryGet();
  const apikey = useStorageStore((s) => s.qqlykmKey);
  const query = useQuery({ ...fetcher, enabled: !!apikey });
  const date = useLocaleDate();
  const time = useLocaleTime();

  const renderQuery = () => {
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

    const list = query.data.data;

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

    return list.map((i, index) => {
      return (
        <React.Fragment key={i.url}>
          <Card modifiers={[fillMaxWidth(), padding(12, 0, 12, 0)]}>
            <Column>
              <Row modifiers={[fillMaxWidth()]} verticalAlignment="center">
                <Spacer modifiers={[width(8)]} />
                <Text style={{ fontSize: 22 }}>#{index + 1}</Text>
                <Spacer modifiers={[weight(1)]} />
                <IconButton
                  onClick={async () => {
                    const [ok] = await t(
                      openBrowserAsync(i.url, {
                        enableBarCollapsing: true,
                        enableDefaultShareMenuItem: true,
                        createTask: false,
                      }),
                    );

                    if (ok) return;

                    Linking.openURL(i.url);
                  }}
                >
                  <Icon
                    source={require("@expo/material-symbols/arrow_right_alt.xml")}
                  />
                </IconButton>
              </Row>
              <Column modifiers={[paddingAll(8)]}>
                <Text style={{ fontSize: 20 }}>{i.year}</Text>
                <Text style={{ fontSize: 14 }}>{i.title}</Text>
              </Column>
            </Column>
          </Card>
        </React.Fragment>
      );
    });
  };

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="History" />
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
                <Column modifiers={[paddingAll(12)]}>
                  <Text style={{ fontSize: 22 }}>{date}</Text>
                  <Text style={{ fontSize: 16 }}>{time}</Text>
                </Column>
              </Card>
              {renderQuery()}
              <Spacer />
            </LazyColumn>
          </PullToRefreshBox>
        </Column>
      </Surface>
    </Host>
  );
}
