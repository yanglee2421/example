import { AppHeader } from "@/components/app-header";
import {
  Column,
  HorizontalDivider,
  Host,
  Icon,
  ListItem,
  Row,
  Spacer,
  Surface,
  Text,
  TextButton,
} from "@expo/ui/jetpack-compose";
import {
  fillMaxWidth,
  paddingAll,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import * as Application from "expo-application";
import * as Linking from "expo-linking";
import { openBrowserAsync } from "expo-web-browser";
import { t } from "try";

const githubUrl = "https://github.com/yanglee2421/example";

export default function About() {
  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column>
          <AppHeader pageName="About" />
          <ListItem>
            <ListItem.OverlineContent>
              <Text>App ID</Text>
            </ListItem.OverlineContent>
            <ListItem.HeadlineContent>
              <Text>{Application.applicationId || ""}</Text>
            </ListItem.HeadlineContent>
            <ListItem.LeadingContent>
              <Icon source={require("@expo/material-symbols/id_card.xml")} />
            </ListItem.LeadingContent>
          </ListItem>
          <HorizontalDivider />
          <ListItem>
            <ListItem.OverlineContent>
              <Text>App Name</Text>
            </ListItem.OverlineContent>
            <ListItem.HeadlineContent>
              <Text>{Application.applicationName || ""}</Text>
            </ListItem.HeadlineContent>
            <ListItem.LeadingContent>
              <Icon source={require("@expo/material-symbols/badge.xml")} />
            </ListItem.LeadingContent>
          </ListItem>
          <HorizontalDivider />
          <ListItem>
            <ListItem.OverlineContent>
              <Text>App Version</Text>
            </ListItem.OverlineContent>
            <ListItem.HeadlineContent>
              <Text>{Application.nativeApplicationVersion || ""}</Text>
            </ListItem.HeadlineContent>
            <ListItem.LeadingContent>
              <Icon source={require("@expo/material-symbols/numbers.xml")} />
            </ListItem.LeadingContent>
          </ListItem>
          <HorizontalDivider />
          <ListItem>
            <ListItem.OverlineContent>
              <Text>Build Version</Text>
            </ListItem.OverlineContent>
            <ListItem.HeadlineContent>
              <Text>{Application.nativeBuildVersion || ""}</Text>
            </ListItem.HeadlineContent>
            <ListItem.LeadingContent>
              <Icon source={require("@expo/material-symbols/build.xml")} />
            </ListItem.LeadingContent>
          </ListItem>
          <Spacer modifiers={[weight(1)]} />
          <Row modifiers={[paddingAll(14)]}>
            <TextButton
              modifiers={[fillMaxWidth()]}

              onClick={async () => {
                const [ok] = await t(async () => {
                  await openBrowserAsync(githubUrl, {
                    enableBarCollapsing: true,
                    enableDefaultShareMenuItem: true,
                    createTask: false,
                  });
                });

                if (ok) return;

                Linking.openURL(githubUrl);
              }}
            >
              <Row
                horizontalArrangement={{ spacedBy: 12 }}
                verticalAlignment="center"
              >
                <Icon
                  source={require("@expo/material-symbols/bug_report.xml")}
                />
                <Text>Open GitHub</Text>
              </Row>
            </TextButton>
          </Row>
        </Column>
      </Surface>
    </Host>
  );
}
