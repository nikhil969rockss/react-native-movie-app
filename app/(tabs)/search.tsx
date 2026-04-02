import { View, Text } from 'react-native'
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";

const SafeAreaView = styled(RNSafeAreaView);

const Search = () => {
  return (
    <SafeAreaView>
      <Text>search</Text>
    </SafeAreaView>
  )
}

export default Search;