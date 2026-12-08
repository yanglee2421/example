import { fetchRandtext } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useStorageStore } from "@/hooks/useStorageStore";
import {
  Button,
  Card,
  CircularProgressIndicator,
  Column,
  HorizontalDivider,
  Host,
  Icon,
  IconButton,
  LazyColumn,
  PullToRefreshBox,
  Row,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  fillMaxWidth,
  padding,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { Share } from "react-native";

export default function Page() {
  const fetcher = fetchRandtext();
  const apikey = useStorageStore((s) => s.qqlykmKey);
  const query = useInfiniteQuery({
    ...fetcher,
    enabled: !!apikey,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
  const queryClient = useQueryClient();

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

    const list = query.data.pages;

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

    return (
      <>
        {list.map((item) => (
          <React.Fragment key={item.data}>
            <Row modifiers={[padding(12, 8, 12, 8)]} verticalAlignment="center">
              <Text modifiers={[weight(1)]}>{item.data.trim()}</Text>
              <IconButton onClick={() => Share.share({ message: item.data })}>
                <Icon source={require("@expo/material-symbols/share.xml")} />
              </IconButton>
            </Row>
            <HorizontalDivider />
          </React.Fragment>
        ))}
        <Row modifiers={[padding(12, 8, 12, 8)]} verticalAlignment="center">
          <Button
            onClick={() => query.fetchNextPage()}
            enabled={!query.isFetchingNextPage}
            modifiers={[fillMaxWidth()]}
          >
            <Text>Load more</Text>
          </Button>
        </Row>
      </>
    );
  };

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="Quote" />
          <PullToRefreshBox
            onRefresh={async () => {
              queryClient.removeQueries({ queryKey: fetcher.queryKey });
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
