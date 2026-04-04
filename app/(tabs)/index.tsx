import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { useRouter } from "expo-router";
import { useFetch } from "@/hooks/useFetch";
import { fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";

const SafeAreaView = styled(RNSafeAreaView);

export default function Index() {
  const router = useRouter();
  const {
    data: popularMovies,
    error: errorPopularMovies,
    loading: loadingPopularMovies,
  } = useFetch(() => fetchMovies({ query: "" }));

  return (
    <View className="flex-1 bg-primary ">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} className="w-12 h-10 mx-auto mt-20 mb-5" />
        <View className="mt-5 flex-1">
          {loadingPopularMovies ? (
            <ActivityIndicator size="large" className="mt-10 self-center" />
          ) : errorPopularMovies ? (
            <Text>
              {errorPopularMovies.toString() ?? "Failed to load movies"}
            </Text>
          ) : (
            <View className="flex-1 mt-5">
              <SearchBar
                onPress={() => router.push("/search")}
                placeholder="Search for a movie.."
              />
              <>
                <Text className="text-lg text-white font-bold mt-5 mb-3">
                  Latest Movies
                </Text>
                <FlatList
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  data={popularMovies}
                  numColumns={3}
                  columnWrapperStyle={{
                    justifyContent: "flex-start",
                    gap: 20,
                    paddingRight: 5,
                    marginBottom: 10,
                  }}
                  contentContainerStyle={{
                    marginTop: 8,
                  }}
                  className="mt-2 pb-32"
                  renderItem={({ item }) => <MovieCard {...item} />}
                />
              </>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
