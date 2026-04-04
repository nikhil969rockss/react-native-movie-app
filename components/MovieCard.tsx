import { IMAGE_URL_PATH, PLACEHOLDER_IMAGE_URL } from "@/constants/data";
import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import { View, Text, TouchableOpacity, Image } from "react-native";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-[30%] mb-4">
        {/* Movie Poster */}
        <Image
          source={{
            uri: poster_path
              ? `${IMAGE_URL_PATH}/${poster_path}`
              : `${PLACEHOLDER_IMAGE_URL}`,
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />
        {/* Movie title */}
        <Text numberOfLines={1} className="text-sm font-bold text-white mt-2">
          {title}
        </Text>
        <View className="flex-row items-center justify-start gap-x-1">
          {/* Movie ratings */}
          <Image source={icons.star} className="size-4" />
          <Text className="text-xs font-bold text-white">
            {vote_average.toFixed(1)}
          </Text>
        </View>
        {/* Movie- release-date and type - movie/show */}

        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-light-300 font-medium mt-1">
            {release_date?.split("-")[0]}
          </Text>
          <Text className="text-xs text-light-300 font-medium mt-1 uppercase">
            Movie
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
