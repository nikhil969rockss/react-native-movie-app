import { View, Text } from 'react-native'
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";

const SafeAreaView = styled(RNSafeAreaView);

const Saved = () => {
  return (
    <SafeAreaView>
      <Text>saved</Text>
    </SafeAreaView>
  )
}

export default Saved;