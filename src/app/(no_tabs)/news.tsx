import { fetchNews } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useStorageStore } from "@/hooks/useStorageStore";
import {
  Card,
  CircularProgressIndicator,
  Column,
  HorizontalDivider,
  Host,
  Icon,
  LazyColumn,
  PullToRefreshBox,
  Row,
  Spacer,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  clickable,
  fillMaxWidth,
  height,
  padding,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Share } from "react-native";

export default function News() {
  const fetcher = fetchNews();
  const apikey = useStorageStore((s) => s.qqlykmKey);
  const query = useQuery({ ...fetcher, enabled: !!apikey });

  const renderQuery = () => {
    if (query.isPending) {
      return (
        <Column
          horizontalAlignment="center"
          modifiers={[fillMaxWidth(), paddingAll(32)]}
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

    const list = query.data.data.news;

    return (
      <>
        <Column modifiers={[padding(12, 8, 12, 8)]}>
          <Text style={{ fontSize: 20 }}>{query.data?.data.date}</Text>
          <Spacer modifiers={[height(2)]} />
          <Text style={{ fontSize: 14 }}>{query.data?.data.weiyu}</Text>
        </Column>
        <HorizontalDivider />
        {list.map((item) => {
          return (
            <React.Fragment key={item}>
              <Row
                modifiers={[
                  clickable(() => Share.share({ message: item })),
                  padding(12, 8, 12, 8),
                ]}
                verticalAlignment="center"
              >
                <Text modifiers={[weight(1)]}>{item.trim()}</Text>
                <Icon source={require("@expo/material-symbols/share.xml")} />
              </Row>
              <HorizontalDivider />
            </React.Fragment>
          );
        })}
      </>
    );
  };

  return (
    <Host style={[{ flex: 1 }]}>
      <Surface>
        <Column>
          <AppHeader pageName="News" />
          <PullToRefreshBox
            onRefresh={async () => {
              await query.refetch();
            }}
            isRefreshing={query.isRefetching}
            contentAlignment="topCenter"
          >
            <LazyColumn>{renderQuery()}</LazyColumn>
          </PullToRefreshBox>
        </Column>
      </Surface>
    </Host>
  );
}
