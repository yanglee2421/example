import { AppHeader } from "@/components/app-header";
import { useLocaleDate } from "@/hooks/use-locale-date";
import { useLocaleTime } from "@/hooks/use-locale-time";
import * as consts from "@/lib/constants";
import {
  Button,
  Card,
  Column,
  Host,
  Icon,
  Row,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  fillMaxWidth,
  height,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import { queryOptions, useQuery } from "@tanstack/react-query";
import * as fs from "expo-file-system";
import { firstValueFrom, timer } from "rxjs";

const fetchDatabaseSize = () => {
  return queryOptions({
    queryKey: ["fetchDatabaseSize", consts.databaseName],
    async queryFn() {
      await firstValueFrom(timer(200));
      const file = new fs.File(
        fs.Paths.document,
        `SQLite/${consts.databaseName}`,
      );

      return file.size || 0;
    },
    networkMode: "offlineFirst",
  });
};

export default function Page() {
  const databaseSize = useQuery(fetchDatabaseSize());
  const date = useLocaleDate();
  const time = useLocaleTime();

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="Atom" showBack={false} />
          <Column
            modifiers={[paddingAll(12)]}
            verticalArrangement={{ spacedBy: 12 }}
          >
            <Card modifiers={[fillMaxWidth()]}>
              <Column
                modifiers={[paddingAll(12)]}
                verticalArrangement={{ spacedBy: 6 }}
              >
                <Text style={{ fontSize: 24 }}>{time}</Text>
                <Text style={{ fontSize: 16 }}>{date}</Text>
              </Column>
            </Card>
            <Card modifiers={[fillMaxWidth()]}>
              <Text modifiers={[paddingAll(12)]}>
                {databaseSize.data?.toString()}
              </Text>
            </Card>
            <Row horizontalArrangement={{ spacedBy: 6 }}>
              <Button modifiers={[weight(1), height(40)]}>
                <Row
                  horizontalArrangement={{ spacedBy: 6 }}
                  horizontalAlignment="center"
                >
                  <Icon
                    source={require("@expo/material-symbols/ads_click.xml")}
                    size={16}
                  />
                  <Text>Favorite</Text>
                </Row>
              </Button>
              <Button modifiers={[weight(1), height(40)]}>
                <Row
                  horizontalArrangement={{ spacedBy: 6 }}
                  horizontalAlignment="center"
                >
                  <Icon
                    source={require("@expo/material-symbols/ads_click.xml")}
                    size={16}
                  />
                  <Text>Favorite</Text>
                </Row>
              </Button>
            </Row>
          </Column>
        </Column>
      </Surface>
    </Host>
  );
}
