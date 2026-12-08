import { fetchHistoryGet } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useLocaleDate } from "@/hooks/useLocaleDate";
import { useLocaleTime } from "@/hooks/useLocaleTime";
import { useStorageStore } from "@/hooks/useStorageStore";
import {
  Card,
  CircularProgressIndicator,
  Column,
  HorizontalDivider,
  Host,
  Icon,
  LazyColumn,
  ListItem,
  PullToRefreshBox,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  clickable,
  fillMaxWidth,
  paddingAll,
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
        <Column
          modifiers={[fillMaxWidth(), paddingAll(32)]}
          horizontalAlignment="center"
        >
          <CircularProgressIndicator />
        </Column>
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

    return list.map((i) => {
      return (
        <React.Fragment key={i.url}>
          <HorizontalDivider />
          <ListItem
            modifiers={[
              clickable(async () => {
                const [ok] = await t(
                  openBrowserAsync(i.url, {
                    enableBarCollapsing: true,
                    enableDefaultShareMenuItem: true,
                    createTask: false,
                  }),
                );

                if (ok) return;

                Linking.openURL(i.url);
              }),
            ]}
          >
            <ListItem.TrailingContent>
              <Icon
                source={require("@expo/material-symbols/arrow_right_alt.xml")}
              />
            </ListItem.TrailingContent>
            <ListItem.OverlineContent>
              <Text>{i.year}</Text>
            </ListItem.OverlineContent>
            <ListItem.HeadlineContent>
              <Text>{i.title}</Text>
            </ListItem.HeadlineContent>
          </ListItem>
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
            <LazyColumn>
              <Column modifiers={[paddingAll(12)]}>
                <Text style={{ fontSize: 22 }}>{date}</Text>
                <Text style={{ fontSize: 16 }}>{time}</Text>
              </Column>
              {renderQuery()}
            </LazyColumn>
          </PullToRefreshBox>
        </Column>
      </Surface>
    </Host>
  );
}
