type TitleData = {
  title?: string;
  title2?: string;
  title3: string;
  title4: string;
  subtitle?: string;
  title5?: string;
  subtitle2?: string;
  button?: string;
  homeHeading?: string;
};

type DataObject = {
  data: TitleData[];
};

import { editedSlice, type SiteMessages } from "@/lib/cms/bundled";
import enData from "@/messages/en.json";
import deData from "@/messages/de.json";
import hrData from "@/messages/hr.json";
import itData from "@/messages/it.json";

const createTitle = (
  title: string,
  title2: string,
  title3: string,
  title4: string,
  subtitle?: string,
  title5?: string,
  subtitle2?: string,
  button?: string,
  homeHeading?: string
): TitleData => {
  return {
    title,
    title2,
    title3,
    title4,
    subtitle,
    title5,
    subtitle2,
    button,
    homeHeading,
  };
};

// Define the data object
export const TitleDataEn: DataObject = {
  data: [
    createTitle(
      enData.Titles.house_page_title,
      enData.Titles.map_heading,
      enData.Titles.Availability_Calendar,
      enData.Titles.Price_list,
      enData.Titles.calendar_subtitle,
      enData.Titles.Surrondings,
      enData.Titles.Surrondings_sub,
      enData.Buttons.Show_Gallery,
      enData.Titles.home_heading
    ),
  ],
};

// You can also define a separate object for German translations if needed
export const TitleDataDE: DataObject = {
  data: [
    createTitle(
      deData.Titles.house_page_title,
      deData.Titles.map_heading,
      deData.Titles.Availability_Calendar,
      deData.Titles.Price_list,
      deData.Titles.calendar_subtitle,
      deData.Titles.Surrondings,
      deData.Titles.Surrondings_sub,
      deData.Buttons.Show_Gallery,
      deData.Titles.home_heading
    ),
  ],
};

export const TitleDataHR: DataObject = {
  data: [
    createTitle(
      hrData.Titles.house_page_title,
      hrData.Titles.map_heading,
      hrData.Titles.Availability_Calendar,
      hrData.Titles.Price_list,
      hrData.Titles.calendar_subtitle,
      hrData.Titles.Surrondings,
      hrData.Titles.Surrondings_sub,
      hrData.Buttons.Show_Gallery,
      hrData.Titles.home_heading
    ),
  ],
};

export const TitleDataIT: DataObject = {
  data: [
    createTitle(
      itData.Titles.house_page_title,
      itData.Titles.map_heading,
      itData.Titles.Availability_Calendar,
      itData.Titles.Price_list,
      itData.Titles.calendar_subtitle,
      itData.Titles.Surrondings,
      itData.Titles.Surrondings_sub,
      itData.Buttons.Show_Gallery,
      itData.Titles.home_heading
    ),
  ],
};

export const getTitleData = (language: string, source?: SiteMessages): DataObject => {
  const live = source && (editedSlice(language, source, "Titles") || editedSlice(language, source, "Buttons"));
  if (!live) {
    switch (language) {
      case "de":
        return TitleDataDE;
      case "hr":
        return TitleDataHR;
      case "it":
        return TitleDataIT;
      default:
        return TitleDataEn;
    }
  }
  return {
    data: [
      createTitle(
        live.Titles.house_page_title,
        live.Titles.map_heading,
        live.Titles.Availability_Calendar,
        live.Titles.Price_list,
        live.Titles.calendar_subtitle,
        live.Titles.Surrondings,
        live.Titles.Surrondings_sub,
        live.Buttons.Show_Gallery,
        live.Titles.home_heading
      ),
    ],
  };
};
