type categorization = {
  value: string;
  title?: string;
};

type DataObject = {
  data: categorization[];
};

import { editedSlice, type SiteMessages } from "@/lib/cms/bundled";
import { defaultCategorizationValues } from "@/lib/cms/fixed";
import enData from "@/messages/en.json";
import deData from "@/messages/de.json";
import hrData from "@/messages/hr.json";
import itData from "@/messages/it.json";

export const Categorization: categorization[] = [
  { value: "⭐⭐⭐⭐⭐" },
  { value: "12 persons" },
  // { value: "520 m²" },
  // { value: "2500 m²" },
];

const replaceCategorization = (data: categorization[], title: string[]) => {
  return data.map((location, index) => ({
    ...location,
    title: title[index],
  }));
};

// Define the data object
export const CategorizationDataEn: DataObject = {
  data: replaceCategorization(Categorization, enData.Categorization.title),
};

// You can also define a separate object for German translations if needed
export const CategorizationDataDE: DataObject = {
  data: replaceCategorization(Categorization, deData.Categorization.title),
};

export const CategorizationDataHR: DataObject = {
  data: replaceCategorization(Categorization, hrData.Categorization.title),
};

export const CategorizationDataIT: DataObject = {
  data: replaceCategorization(Categorization, itData.Categorization.title),
};

export const getCategorizationData = (
  language: string,
  source?: SiteMessages & { CategorizationValues?: string[] }
): DataObject => {
  const valuesSame =
    !source?.CategorizationValues ||
    source.CategorizationValues === defaultCategorizationValues;
  const live = editedSlice(language, source, "Categorization");
  if ((!live && valuesSame) || !source) {
    switch (language) {
      case "de":
        return CategorizationDataDE;
      case "hr":
        return CategorizationDataHR;
      case "it":
        return CategorizationDataIT;
      default:
        return CategorizationDataEn;
    }
  }
  const values = source.CategorizationValues ?? defaultCategorizationValues;
  return {
    data: values.map((value, index) => ({
      value,
      title: source.Categorization.title[index],
    })),
  };
};
