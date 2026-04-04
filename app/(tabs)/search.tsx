import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useFetch } from "@/hooks/useFetch";
import { fetchMovies } from "@/services/api";
import { updateSearchCount } from "@/services/appwrite";
import { usePathname } from "expo-router";
import { styled } from "nativewind";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  View
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const Search = () => {
  //states
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);
  const path = usePathname();

  const {
    data: searchMovies,
    error,
    loading,
    refetch,
    reset,
  } = useFetch(() => fetchMovies({ query: searchQuery }), false);

  // debounced search
  useEffect(() => {
    let timeoutId: number;

    if (searchQuery.trim()?.length > 0) {
      timeoutId = setTimeout(async () => {
        await refetch();
      }, 500);
    } else {
      reset();
    }
    return () => clearTimeout(timeoutId);
  }, [searchQuery.length]);

  useEffect(() => {
    if (searchMovies?.length > 0) {
      (async () =>
        await updateSearchCount(searchQuery?.trim(), searchMovies[0]))();
    }
  }, [searchMovies]);

  // auto focus on search bar when entering search page
  useEffect(() => {
    if (!searchRef.current) return;
    if (path === "/search")
      //@ts-ignore
      searchRef.current.focus();
  }, [path, searchRef]);

  return (
    <View className="flex-1 bg-primary ">
      <Image
        source={images.bg}
        className="w-full flex-1 absolute z-0"
        resizeMode="cover"
      />

      <FlatList
        data={searchMovies}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerClassName="px-4 pb-30 mt-[10px] "
        columnWrapperClassName="flex-start  gap-5 pr-[5px] mb-[10px]"
        numColumns={3}
        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-20 items-center">
              <Image source={icons.logo} className="w-12 h-10" />
            </View>
            <View className="my-5">
              <SearchBar
                ref={searchRef}
                placeholder="Search through 1000+ movies online "
                value={searchQuery}
                onChangeText={(text) => setSearchQuery(text)}
              />
            </View>
            {/* for loading UI */}
            {loading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                className="mt-10 self-center"
              />
            )}
            {/* for error UI */}
            {error && (
              <Text className="text-red-500 px-5 my-3">
                {/* @ts-ignore */}
                Error: {errorSearchMovies?.message}
              </Text>
            )}
            {!loading &&
              !error &&
              "Search Term".trim() &&
              searchMovies?.length > 0 && (
                <Text className="text-xl text-white font-bold mb-4">
                  Search Results for{" "}
                  <Text className="text-accent">{searchQuery?.trim()}</Text>
                </Text>
              )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-gray-500">
                {searchQuery?.trim()
                  ? "No results found"
                  : "Search for a movie"}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default Search;
