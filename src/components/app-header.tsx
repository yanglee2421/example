import arrow_left_alt from "@expo/material-symbols/arrow_left_alt.xml";
import more_vert from "@expo/material-symbols/more_vert.xml";
import {
  HorizontalDivider,
  Icon,
  IconButton,
  Row,
  Spacer,
  Text,
} from "@expo/ui/jetpack-compose";
import { padding, weight, width } from "@expo/ui/jetpack-compose/modifiers";
import { useRouter } from "expo-router";

interface AppHeaderProps {
  pageName: string;
  showBack?: boolean;
}

export const AppHeader = (props: AppHeaderProps) => {
  const { pageName, showBack = true } = props;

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
            <Icon source={arrow_left_alt} />
          </IconButton>
        ) : (
          <Spacer modifiers={[width(16)]} />
        )}
        <Text style={{ fontSize: 24 }}>{pageName}</Text>
        <Spacer modifiers={[weight(1)]} />
        <IconButton>
          <Icon source={more_vert} />
        </IconButton>
      </Row>
      <HorizontalDivider />
    </>
  );
};
