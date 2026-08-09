import { Text, TextInput, TextInputProps, View } from "react-native";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";
import { ui } from "../../../constants/theme/styles";
import PasswordInput from "./PasswordInput";

interface TProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  rules?: RegisterOptions<T, Path<T>>;
  error?: string;
  secure?: boolean;
  testID?: string;
  keyboardType?: TextInputProps["keyboardType"];
}

const FormField = <T extends FieldValues>({
  control,
  name,
  label,
  rules,
  error,
  secure,
  testID,
  keyboardType,
}: TProps<T>) => (
  <View className={ui.authForm.field}>
    <Text className={ui.authForm.label}>{label}</Text>
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, onBlur, value } }) =>
        secure ? (
          <PasswordInput
            testID={testID}
            value={value as string}
            onChangeText={onChange}
            onBlur={onBlur}
          />
        ) : (
          <TextInput
            testID={testID}
            className={ui.authForm.input}
            value={value as string}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType={keyboardType}
            autoCapitalize="none"
          />
        )
      }
    />
    {error && <Text className={ui.authForm.error}>{error}</Text>}
  </View>
);

export default FormField;
