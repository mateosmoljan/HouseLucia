import { getContactData } from "@/lib/contact";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";
import React from "react";

function HolidayHome() {
  const [home, setHome] = React.useState("");
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const ContactData = getContactData(localeActive, messages);

  const handleChange = (event: SelectChangeEvent) => {
    setHome(event.target.value as string);
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="demo-simple-select-label" className="!font-Bold">
        {messages.Fixed.contact.holidayHome}
      </InputLabel>
      <Select
        required
        labelId="demo-simple-select-label"
        className="w-full bg-white"
        id="demo-simple-select"
        size="small"
        name="holidayHome"
        value={home}
        label={messages.Fixed.contact.holidayHomeValue}
        onChange={handleChange}
        placeholder={messages.Fixed.contact.holidayHomeValue}
      >
        <MenuItem value={"House Lucia"} className="!pl-4">
          {messages.Fixed.contact.holidayHomeOption}
        </MenuItem>
      </Select>
    </FormControl>
  );
}

export default HolidayHome;
