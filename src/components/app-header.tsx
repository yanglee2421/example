import {
  DropdownMenu,
  DropdownMenuItem,
  HorizontalDivider,
  Icon,
  IconButton,
  Row,
  Spacer,
  Text,
} from "@expo/ui/jetpack-compose";
import { padding, weight, width } from "@expo/ui/jetpack-compose/modifiers";
import { useRouter } from "expo-router";
import React from "react";

interface AppHeaderProps {
  pageName: string;
  showBack?: boolean;
}

export const AppHeader = (props: AppHeaderProps) => {
  const { pageName, showBack = true } = props;

  const [isExpanded, setIsExpanded] = React.useState(false);

  const router = useRouter();

  return (
    <>
      <Row verticalAlignment="center" modifiers={[padding(0, 8, 0, 8)]}>
        {showBack ? (
          <IconButton
            onClick={() => {
              router.back();
            }}
          >
            <Icon
              source={require("@expo/material-symbols/arrow_left_alt.xml")}
            />
          </IconButton>
        ) : (
          <Spacer modifiers={[width(16)]} />
        )}
        <Text style={{ fontSize: 24 }}>{pageName}</Text>
        <Spacer modifiers={[weight(1)]} />
        <DropdownMenu
          expanded={isExpanded}
          onDismissRequest={() => setIsExpanded(false)}
        >
          <DropdownMenu.Trigger>
            <IconButton onClick={() => setIsExpanded(true)}>
              <Icon source={require("@expo/material-symbols/more_vert.xml")} />
            </IconButton>
          </DropdownMenu.Trigger>
          <DropdownMenu.Items>
            <DropdownMenuItem
              onClick={() => {
                setIsExpanded(false);
              }}
            >
              <DropdownMenuItem.Text>
                <Text>Home</Text>
              </DropdownMenuItem.Text>
              <DropdownMenuItem.LeadingIcon>
                <Icon source={require("@expo/material-symbols/home.xml")} />
              </DropdownMenuItem.LeadingIcon>
            </DropdownMenuItem>
          </DropdownMenu.Items>
        </DropdownMenu>
      </Row>
      <HorizontalDivider />
    </>
  );
};
