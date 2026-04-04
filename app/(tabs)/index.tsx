import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingCard from "@/components/TrendingCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useFetch } from "@/hooks/useFetch";
import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function Index() {
  const router = useRouter();

  const {
    data: trendingMovies,
    error: trendingMoviesError,
    loading: loadingTrendingMovies,
  } = useFetch(getTrendingMovies);

  // fetching latest movies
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
          {/* loading spinner */}
          {loadingPopularMovies || loadingTrendingMovies ? (
            <ActivityIndicator size="large" className="mt-10 self-center" />
          ) : // Error display
          errorPopularMovies || trendingMoviesError ? (
            <Text>
              {errorPopularMovies?.toString() ||
                trendingMoviesError?.toString() ||
                "Failed to load movies"}
            </Text>
          ) : (
            <View className="flex-1 mt-5">
              <SearchBar
                onPress={() => router.push("/search")}
                placeholder="Search for a movie..."
              />
              {/* Trending movies section */}
              {trendingMovies && trendingMovies?.length > 0 && (
                <View className="mt-10">
                  <Text className="text-white text-2xl font-black mb-3">
                    Trending Movies
                  </Text>
                  <FlatList
                    data={trendingMovies}
                    keyExtractor={(item) => item.$id.toString()}
                    renderItem={({ item, index }) => (
                      <TrendingCard movie={item} index={index} />
                    )}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    ItemSeparatorComponent={() => (
                      <View className="w-12"></View>
                    )}
                    contentContainerClassName="pr-10"
                  />
                </View>
              )}
              <>
                <Text className="text-2xl text-white font-black mt-10 mb-3">
                  Latest Movies
                </Text>
                <FlatList
                  keyExtractor={(item) => item.id.toString()}
                  scrollEnabled={false}
                  data={popularMovies}
                  numColumns={3}
                  columnWrapperClassName="flex-start gap-5 pr-[5px] mb-[10px]"
                  contentContainerClassName="pb-30"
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
