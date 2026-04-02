import { View, Text, ImageBackground, Image } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import { Tabs } from "expo-router";
import { tabsIcon } from "@/constants/data";
import { images } from "@/constants/images";

const SafeAreaView = styled(RNSafeAreaView);

const TabIcon = ({ focused, icon, title }: TabIconProps) => {
  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        className="flex flex-row items-center justify-center min-w-29 mt-4 border-2  min-h-14 overflow-hidden rounded-full"
      >
        <Image source={icon} tintColor="#151312" className="size-5" />
        <Text className="text-secondary text-base font-semibold ml-2">
          {title}
        </Text>
      </ImageBackground>
    );
  }
  return (
    <View className=" justify-center items-center mt-4 rounded-full">
      <Image source={icon} tintColor="#a8b5db" className="size-6" />
    </View>
  );
};

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#0f0d23",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 36,
          paddingHorizontal: 8,
          height: 55,
          position: "absolute",
          borderWidth: 1,
          borderColor: "#0f0d23",
          overflow: "hidden",
        },
      }}
    >
      {tabsIcon.map((tab) => (
        <Tabs.Screen
          key={tab.id}
          name={tab.name}
          options={{
            headerShown: false,
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} title={tab.title} icon={tab.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;
