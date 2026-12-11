import { fetchFengjing } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useStorageStore } from "@/hooks/use-storage-store";
import { downloadFile } from "@/lib/expo";
import { nativeConfirm } from "@/lib/react-native";
import {
  Box,
  Button,
  Card,
  CircularProgressIndicator,
  Column,
  Host,
  Image,
  LazyColumn,
  PullToRefreshBox,
  SnackbarHost,
  SnackbarHostRef,
  Spacer,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  align,
  clickable,
  clip,
  fillMaxWidth,
  height,
  padding,
  paddingAll,
  Shapes,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { t } from "try";

const fetcher = fetchFengjing();

export default function Page() {
  const snackbarRef = React.useRef<SnackbarHostRef>(null);

  const apikey = useStorageStore((s) => s.qqlykmKey);
  const query = useInfiniteQuery({ ...fetcher, enabled: !!apikey });
  const queryClient = useQueryClient();

  const hanldeImagePress = async (url: string) => {
    const [ok] = await t(async () => {
      await downloadFile(url);
      await nativeConfirm("Download ?", "Download image");
    });

    if (!ok) {
      snackbarRef.current?.showSnackbar({ message: "Cancel" });
    }
  };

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
        {list.map((item) => (
          <React.Fragment key={item.data.cover}>
            <Box
              modifiers={[
                padding(12, 0, 12, 0),
                clickable(() => {
                  const url = item.data.cover;
                  hanldeImagePress(url);
                }),
              ]}
            >
              <Image
                source={{ uri: item.data.cover }}
                modifiers={[clip(Shapes.RoundedCorner(12)), height(218)]}
                contentScale="fillHeight"
              />
              <Text
                color={"#fff"}
                style={{
                  fontSize: 18,
                }}
                modifiers={[align("center")]}
              >
                {item.data.tag}
              </Text>
            </Box>
          </React.Fragment>
        ))}
        <Button
          enabled={!query.isFetchingNextPage}
          modifiers={[fillMaxWidth(), padding(12, 0, 12, 0), height(40)]}
          onClick={() => {
            query.fetchNextPage();
          }}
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
          <AppHeader pageName="Landscape" />
          <Box modifiers={[weight(1)]}>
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
          </Box>
          <Box modifiers={[fillMaxWidth()]}>
            <SnackbarHost ref={snackbarRef} />
          </Box>
        </Column>
      </Surface>
    </Host>
  );
}
