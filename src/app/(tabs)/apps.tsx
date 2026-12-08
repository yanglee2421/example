import { AppHeader } from "@/components/app-header";
import {
  Column,
  HorizontalDivider,
  Host,
  Icon,
  LazyColumn,
  ListItem,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import { clickable } from "@expo/ui/jetpack-compose/modifiers";
import { useRouter } from "expo-router";
import React from "react";

export default function Account() {
  const router = useRouter();

  const list = [
    {
      label: "About",
      href: "/about" as const,
      icon: <Icon source={require("@expo/material-symbols/info_i.xml")} />,
    },
    {
      label: "Date Picker",
      href: "/datepicker" as const,
      icon: (
        <Icon source={require("@expo/material-symbols/calendar_today.xml")} />
      ),
    },
    {
      label: "QR Code Scaner",
      href: "/qrcode" as const,
      icon: (
        <Icon source={require("@expo/material-symbols/qr_code_scanner.xml")} />
      ),
    },
    {
      label: "Network",
      href: "/network" as const,
      icon: (
        <Icon source={require("@expo/material-symbols/network_node.xml")} />
      ),
    },
    {
      label: "Bing",
      href: "/bing" as const,
      icon: (
        <Icon source={require("@expo/material-symbols/image_search.xml")} />
      ),
    },
    {
      label: "News",
      href: "/news" as const,
      icon: <Icon source={require("@expo/material-symbols/news.xml")} />,
    },
    {
      label: "Landscape",
      href: "/fengjing" as const,
      icon: <Icon source={require("@expo/material-symbols/imagesmode.xml")} />,
    },
    {
      label: "History",
      href: "/history" as const,
      icon: <Icon source={require("@expo/material-symbols/book_ribbon.xml")} />,
    },
    {
      label: "Locking Dog",
      href: "/locking_dog" as const,
      icon: (
        <Icon
          source={require("@expo/material-symbols/sound_detection_dog_barking.xml")}
        />
      ),
    },
    {
      label: "Movie",
      href: "/movie" as const,
      icon: <Icon source={require("@expo/material-symbols/movie.xml")} />,
    },
    {
      label: "Rand Text",
      href: "/randtext" as const,
      icon: (
        <Icon source={require("@expo/material-symbols/format_quote.xml")} />
      ),
    },
    {
      label: "Gallery",
      href: "/gallery" as const,
      icon: (
        <Icon
          source={require("@expo/material-symbols/gallery_thumbnail.xml")}
        />
      ),
    },
  ].sort((c, n) => c.label.localeCompare(n.label));

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="Apps" showBack={false} />
          <LazyColumn>
            {list.map((item, index) => {
              return (
                <React.Fragment key={item.href}>
                  {!!index && <HorizontalDivider />}
                  <ListItem
                    modifiers={[
                      clickable(() => {
                        router.push(item.href);
                      }),
                    ]}
                  >
                    <ListItem.LeadingContent>
                      {item.icon}
                    </ListItem.LeadingContent>
                    <ListItem.SupportingContent>
                      <Text>{item.label}</Text>
                    </ListItem.SupportingContent>
                  </ListItem>
                </React.Fragment>
              );
            })}
          </LazyColumn>
        </Column>
      </Surface>
    </Host>
  );
}
