import { Pressable, Text } from "react-native";

export const DatePickerStub = ({
  onChange,
}: {
  onChange: (date: Date) => void;
}) => (
  <Pressable testID="stub-date" onPress={() => onChange(new Date(2026, 7, 15))}>
    <Text>stub-date</Text>
  </Pressable>
);

export const DropdownMenuStub = ({
  onChange,
}: {
  onChange: (value: string) => void;
}) => (
  <Pressable testID="stub-mealtype" onPress={() => onChange("breakfast")}>
    <Text>stub-mealtype</Text>
  </Pressable>
);

export const MealPhotoFieldStub = ({
  onAddPhotos,
}: {
  onAddPhotos: (uris: string[]) => void;
}) => (
  <Pressable
    testID="stub-photo"
    onPress={() => onAddPhotos(["file:///new-photo.jpg"])}
  >
    <Text>stub-photo</Text>
  </Pressable>
);
