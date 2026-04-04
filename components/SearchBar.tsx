import { icons } from "@/constants/icons";
import { View, Text, Image, TextInput } from "react-native";

const SearchBar = ({ placeholder, onPress }: SearchBarProps) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image
        source={icons.search}
        className="size-6"
        resizeMode="contain"
        tintColor="#a8b5db"
      />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#a8b5db"
        onPress={onPress}
        value=""
        onChangeText={() => {}}
        className="flex-1  ml-2 text-white"
      />
    </View>
  );
};

export default SearchBar;
