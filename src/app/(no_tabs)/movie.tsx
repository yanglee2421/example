import { fetchJijiangshangying } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useStorageStore } from "@/hooks/useStorageStore";
import {
  Box,
  Card,
  CircularProgressIndicator,
  Column,
  HorizontalDivider,
  Host,
  Image,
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
  paddingAll,
  weight,
  width,
  wrapContentHeight,
} from "@expo/ui/jetpack-compose/modifiers";
import { useQuery } from "@tanstack/react-query";
import React from "react";

export default function Page() {
  const fetcher = fetchJijiangshangying();
  const apikey = useStorageStore((s) => s.qqlykmKey);
  const query = useQuery({ ...fetcher, enabled: !!apikey });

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

    return (
      <>
        {list.map((item) => {
          return (
            <React.Fragment key={item.title}>
              <Row
                modifiers={[wrapContentHeight(), paddingAll(10)]}
                horizontalArrangement={{ spacedBy: 12 }}
              >
                <Image
                  source={{ uri: item.picUrl }}
                  modifiers={[width(80), height(120)]}
                />
                <Column
                  modifiers={[weight(1), height(120)]}
                  verticalArrangement={{ spacedBy: 2 }}
                >
                  <Text style={{ fontSize: 18 }}>{item.title}</Text>
                  <Spacer />
                  <Text style={{ fontSize: 16 }}>{item.director}</Text>
                  <Text style={{ fontSize: 14 }}>{item.type}</Text>
                  <Text style={{ fontSize: 12 }}>{item.actors}</Text>
                  <Text style={{ fontSize: 12 }}>{item.releaseDateStr}</Text>
                </Column>
              </Row>
              <HorizontalDivider />
            </React.Fragment>
          );
        })}
      </>
    );
  };

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="Movies" />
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
