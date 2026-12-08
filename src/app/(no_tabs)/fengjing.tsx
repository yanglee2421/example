import { fetchFengjing } from "@/api/qqlykm_cn";
import { AppHeader } from "@/components/app-header";
import { useStorageStore } from "@/hooks/useStorageStore";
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
        <Column modifiers={[fillMaxWidth(), paddingAll(32), align("center")]}>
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

    return list.map((item) => (
      <React.Fragment key={item.data.cover}>
        <Spacer modifiers={[height(12)]} />
        <Box modifiers={[padding(12, 0, 12, 0)]}>
          <Image
            source={{ uri: item.data.cover }}
            modifiers={[clip(Shapes.RoundedCorner(12)), height(218)]}
            contentScale="crop"
          />
          <Column
            modifiers={[
              clickable(() => {
                const url = item.data.cover;
                hanldeImagePress(url);
              }),
              align("center"),
            ]}
          >
            <Spacer />
            <Text color={"#fff"}>{item.data.tag}</Text>
            <Spacer />
          </Column>
        </Box>
      </React.Fragment>
    ));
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
              <LazyColumn>
                {renderQuery()}
                <Column modifiers={[padding(12, 8, 12, 8)]}>
                  <Button
                    enabled={!query.isFetchingNextPage}
                    modifiers={[fillMaxWidth()]}
                    onClick={() => {
                      query.fetchNextPage();
                    }}
                  >
                    <Text>Load more</Text>
                  </Button>
                </Column>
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
