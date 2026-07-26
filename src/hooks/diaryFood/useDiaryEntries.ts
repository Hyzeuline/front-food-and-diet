import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { type DiaryEntry } from "../../types/diary";
import { toLocalDateString } from "../../utils/formatDate";

export const useDiaryEntries = (userId: string | undefined, date: Date) => {
  const localDate = toLocalDateString(date);

  return useQuery({
    queryKey: ["diary-food", userId, localDate],
    queryFn: async () => {
      const { data } = await api.get<DiaryEntry[]>("/diary-food", {
        params: { date: localDate },
      });
      return data;
    },
    enabled: !!userId,
  });
};
