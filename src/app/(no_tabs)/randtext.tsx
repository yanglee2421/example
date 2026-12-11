import { fetchRandtext } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useStorageStore } from "@/hooks/use-storage-store";
import {
  Box,
  Button,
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
        {list.map((item, index) => (
          <React.Fragment key={item.data}>
            <Card modifiers={[fillMaxWidth(), padding(12, 0, 12, 0)]}>
              <Column>
                <Row modifiers={[fillMaxWidth()]} verticalAlignment="center">
                  <Spacer modifiers={[width(8)]} />
                  <Text style={{ fontSize: 22 }}>#{index + 1}</Text>
                  <Spacer modifiers={[weight(1)]} />
                  <IconButton
                    onClick={() => Share.share({ message: item.data })}
                  >
                    <Icon
                      source={require("@expo/material-symbols/share.xml")}
                    />
                  </IconButton>
                </Row>
                <Text modifiers={[padding(8, 0, 8, 8)]}>
                  {item.data.trim()}
                </Text>
              </Column>
            </Card>
          </React.Fragment>
        ))}
        <Button
          onClick={() => query.fetchNextPage()}
          enabled={!query.isFetchingNextPage}
          modifiers={[fillMaxWidth(), padding(12, 0, 12, 0), height(40)]}
        >
          <Text>Load more</Text>
        </Button>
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
