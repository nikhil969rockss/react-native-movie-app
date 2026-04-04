import { icons } from "@/constants/icons";
export const tabsIcon: AppTabIcon[] = [
  {
    id: 1,
    name: "index",
    title: "Home",
    icon: icons.home,
  },
  {
    id: 2,
    name: "search",
    title: "Search",
    icon: icons.search,
  },
  {
    id: 3,
    name: "saved",
    title: "Saved",
    icon: icons.save,
  },
  {
    id: 4,
    name: "profile",
    title: "Profile",
    icon: icons.person,
  },
];

export const IMAGE_URL_PATH = "https://image.tmdb.org/t/p/w500";

export const PLACEHOLDER_IMAGE_URL =
  "https://placehold.co/600x400/1a1a1a/ffffff.png";

// For UI related Purpose function

// export const errorFetching = async (fn: () => Promise<any>): Promise<any> => {
//   await fn();
//   throw new Error("Something went wrong");
// };
