import { AppHeader } from "@/components/app-header";
import event from "@expo/material-symbols/event.xml";
import {
  Card,
  Column,
  DatePickerDialog,
  Host,
  Icon,
  IconButton,
  OutlinedTextField,
  Row,
  Surface,
  Text,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import {
  fillMaxWidth,
  padding,
  paddingAll,
} from "@expo/ui/jetpack-compose/modifiers";
import dayjs from "dayjs";
import React from "react";
import { scheduleOnUI } from "react-native-worklets";

interface DateFieldProps {
  value: Date;
  onChange: (date: Date) => void;
  label: string;
  helperText: string;
}

const DateField = (props: DateFieldProps) => {
  const { value, onChange, label, helperText } = props;

  const [show, setShow] = React.useState(false);

  const nativeText = useNativeState(value.toLocaleDateString());

  const handleChange = React.useCallback(
    (text: string) => {
      "worklet";
      nativeText.value = text;
    },
    [nativeText],
  );

  return (
    <>
      <OutlinedTextField
        value={nativeText}
        onValueChange={handleChange}
        readOnly
        singleLine
        modifiers={[fillMaxWidth()]}
      >
        <OutlinedTextField.Label>
          <Text>{label}</Text>
        </OutlinedTextField.Label>
        <OutlinedTextField.Placeholder>
          <Text>Placeholder</Text>
        </OutlinedTextField.Placeholder>
        <OutlinedTextField.SupportingText>
          <Text>{helperText}</Text>
        </OutlinedTextField.SupportingText>
        <OutlinedTextField.TrailingIcon>
          <IconButton onClick={() => setShow(true)}>
            <Icon source={event} />
          </IconButton>
        </OutlinedTextField.TrailingIcon>
      </OutlinedTextField>
      {show && (
        <DatePickerDialog
          onDismissRequest={() => {
            setShow(false);
          }}
          initialDate={value.toISOString()}
          onDateSelected={(date) => {
            onChange(date);
            setShow(false);
            scheduleOnUI(handleChange, date.toLocaleDateString());
          }}
        />
      )}
    </>
  );
};

export default function DatePickerPage() {
  const [begin, setBegin] = React.useState(() => new Date());
  const [end, setEnd] = React.useState(() => new Date());

  const calcDayCount = (begin: Date, end: Date) => {
    const count = dayjs(end).diff(dayjs(begin), "day") + 1;

    return count;
  };

  return (
    <Host style={{ flex: 1 }}>
      <Surface>
        <Column verticalArrangement={{ spacedBy: 12 }}>
          <AppHeader pageName="Date Picker" />
          <Card modifiers={[padding(12, 0, 12, 0), fillMaxWidth()]}>
            <Column modifiers={[paddingAll(12)]}>
              <Text style={{ fontSize: 20 }}>
                {`共${calcDayCount(begin, end)}天`}
              </Text>
            </Column>
          </Card>
          <Row modifiers={[padding(12, 0, 12, 0)]}>
            <DateField
              value={begin}
              onChange={setBegin}
              label="开始日期"
              helperText="请选择开始日期"
            />
          </Row>
          <Row modifiers={[padding(12, 0, 12, 0)]}>
            <DateField
              value={end}
              onChange={setEnd}
              label="结束日期"
              helperText="请选择结束日期"
            />
          </Row>
        </Column>
      </Surface>
    </Host>
  );
}
