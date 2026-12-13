import { fetchNews } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useStorageStore } from "@/hooks/use-storage-store";
import {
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
  height,
  padding,
  paddingAll,
  weight,
  width,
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
        <Card modifiers={[fillMaxWidth(), padding(12, 0, 12, 0)]}>
          <Column modifiers={[paddingAll(8)]}>
            <Text style={{ fontSize: 20 }}>{query.data?.data.date}</Text>
            <Spacer modifiers={[height(2)]} />
            <Text style={{ fontSize: 14 }}>{query.data?.data.weiyu}</Text>
          </Column>
        </Card>
        {list.map((item, index) => {
          return (
            <React.Fragment key={item}>
              <Card modifiers={[padding(12, 0, 12, 0)]}>
                <Column>
                  <Row
                    modifiers={[fillMaxWidth()]}
                    verticalAlignment={"center"}
                  >
                    <Spacer modifiers={[width(8)]} />
                    <Text style={{ fontSize: 22 }}>#{index + 1}</Text>
                    <Spacer modifiers={[weight(1)]} />
                    <IconButton onClick={() => Share.share({ message: item })}>
                      <Icon
                        source={require("@expo/material-symbols/share.xml")}
                      />
                    </IconButton>
                  </Row>
                  <Text modifiers={[padding(8, 0, 8, 8)]}>{item.trim()}</Text>
                </Column>
              </Card>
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
            <LazyColumn verticalArrangement={{ spacedBy: 12 }}>
              <Spacer />
              {renderQuery()}
              <Spacer />
            </LazyColumn>
          </PullToRefreshBox>
        </Column>
      </Surface>
    </Host>
  );
}
