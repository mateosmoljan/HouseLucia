import { getCalendarData } from "@/lib/Calendar";
import { useLocale } from "next-intl";
import { useSiteMessages } from "@/lib/cms/useSiteMessages";

const Key = (): JSX.Element => {
  const localeActive = useLocale();
  const messages = useSiteMessages();
  const CalendarData = getCalendarData(localeActive, messages);
  return (
    <div className="key" data-testid="key">
      <div className="type bookedType" data-testid="bookedType">
        <span>{CalendarData.data[0].booked}</span>
      </div>

      {/* <div className="type CheckInType" data-testid="lateCheckoutType">
        <span>{CalendarData.data[0].checkIn}</span>
      </div>
      <div className="type lateCheckoutType" data-testid="lateCheckoutType">
        <span>{CalendarData.data[0].checkOut}</span>
      </div> */}
    </div>
  );
};

export default Key;
