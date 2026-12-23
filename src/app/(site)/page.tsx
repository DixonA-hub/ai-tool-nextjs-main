import Phosphor from "@/components/Home/Phosphor";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Angela Dixon | Software Developer",
  description:
    "Angela Dixon is a software developer and U.S. Air Force veteran building practical, user-focused solutions that solve real-world problems.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' rx='3' fill='%23101010'/%3E%3Cpath d='M3 4h5l2 2v4l-2 2H3V4zm2 2v4h2l1-1V7L7 6H5z' fill='%23ff8a3d'/%3E%3C/svg%3E",
  },
};

export default function Home() {
  return <Phosphor />;
}
