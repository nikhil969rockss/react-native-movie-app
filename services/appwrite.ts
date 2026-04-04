import { IMAGE_URL_PATH } from "@/constants/data";
import { Client, ID, Query, TablesDB } from "react-native-appwrite";

//track the searches made by the user

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;

const ENDPOINT = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!;
const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID);

const database = new TablesDB(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
  // check if a record of that search has alreay been stored
  // if the record is found, increment the searchCount field
  // if no record is found, create a new searchTerm record and initialize count-> 1
  try {
    const result = await database.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [Query.equal("searchTerm", query)],
    });
    if (!result.rows.length) {
      // create a new record
      await database.createRow({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
        rowId: ID.unique(),
        data: {
          searchTerm: query,
          movie_id: movie.id,
          count: 1,
          poster_url: `${IMAGE_URL_PATH}/${movie.poster_path}`,
          title: movie.title,
        },
      });
    } else {
      //update the existing record
      const existingMovie = result.rows[0];

      await database.updateRow({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
        rowId: existingMovie.$id,
        data: {
          count: existingMovie.count + 1,
          poster_url: `${IMAGE_URL_PATH}/${movie.poster_path}`,
        },
      });
    }
  } catch (error) {
    console.log("update search count error:", error);
  }
};

export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await database.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [Query.limit(5), Query.orderDesc("count")],
    });
    return result.rows as unknown as TrendingMovie[];
  } catch (error) {
    console.log("getTrendingMovies error:", error);
    return undefined;
  }
};
