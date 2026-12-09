import { AppHeader } from "@/components/app-header";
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
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  align,
  fillMaxWidth,
  height,
  width as jetWidth,
  onSizeChanged,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import { useQuery } from "@tanstack/react-query";
import { Album, usePermissions } from "expo-media-library";
import React from "react";

interface AlbumItemProps {
  album: Album;
}

const AlbumItem = (props: AlbumItemProps) => {
  const [width, setWidth] = React.useState(0);

  const query = useQuery({
    queryKey: ["gallery", "album", props.album.id],
    queryFn: async () => {
      const title = await props.album.getTitle();
      const assets = await props.album.getAssets();
      const images = await Promise.all(assets.map((item) => item.getUri()));

      return { title, assets: images };
    },
  });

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
    return <></>;
  }

  return (
    <Box
      modifiers={[
        onSizeChanged((s) => {
          setWidth(s.width);
        }),
        fillMaxWidth(),
      ]}
    >
      <Column>
        <Text>{query.data.title}</Text>
        {query.data.assets.map((i) => {
          console.log(i);

          return (
            <Image
              key={i}
              source={{ uri: i }}
              modifiers={[jetWidth(width), height(400)]}
            />
          );
        })}
      </Column>
    </Box>
  );
};

const GalleryContent = () => {
  const query = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const result = await Album.getAll();

      return result.slice(0, 10);
    },
  });

  return (
    <PullToRefreshBox
      onRefresh={async () => {
        await query.refetch();
      }}
      isRefreshing={query.isRefetching}
      contentAlignment="topCenter"
    >
      <LazyColumn>
        {query.data?.map((item) => {
          return <AlbumItem key={item.id} album={item} />;
        })}
      </LazyColumn>
    </PullToRefreshBox>
  );
};

export default function GalleryPage() {
  const [permissionResponse, requestPermission] = usePermissions({
    granularPermissions: ["photo"],
  });

  const renderContent = () => {
    if (!permissionResponse) {
      return (
        <Column modifiers={[fillMaxWidth(), paddingAll(32), align("center")]}>
          <CircularProgressIndicator />
        </Column>
      );
    }

    if (!permissionResponse?.granted) {
      return (
        <Box modifiers={[weight(1)]}>
          <Card modifiers={[fillMaxWidth(), paddingAll(12), align("center")]}>
            <Column
              modifiers={[paddingAll(16)]}
              verticalArrangement={{ spacedBy: 6 }}
            >
              <Text style={{ fontSize: 18 }}>Access to Photos Required</Text>
              <Text>
                This app needs access to your photos to display the gallery.
                Please grant access to continue.
              </Text>
              <Button modifiers={[fillMaxWidth()]} onClick={requestPermission}>
                <Text>Allow Photo Access</Text>
              </Button>
            </Column>
          </Card>
        </Box>
      );
    }

    return <GalleryContent />;
  };

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="Gallery" />
          {renderContent()}
        </Column>
      </Surface>
    </Host>
  );
}
