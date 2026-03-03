import { addHours, parseISO, format } from "date-fns";
import { es } from "date-fns/locale";

export const formatDate = (isoDate: string): string => {
  const date = addHours(parseISO(isoDate), new Date().getTimezoneOffset() / 60);
  if (isNaN(date.getTime())) {
    return "";
  }
  return format(date, "d 'de' MMMM 'de' yyyy", { locale: es });
};
