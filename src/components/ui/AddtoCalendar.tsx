import { AddToCalendarButton } from 'add-to-calendar-button-react';
import type { AddToCalendarButtonType } from 'add-to-calendar-button-react';

export default function atcb(props: AddToCalendarButtonType) {
  return (
    <AddToCalendarButton
      label={props.label}
      name={props.name}
      location={props.location}
      startDate={props.startDate}
      endDate={props.endDate}
      startTime={props.startDate ? new Date(props.startDate).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      }) : ""}
      endTime={props.endDate
      ? new Date(props.endDate).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        })
      : ""}
      timeZone={props.timeZone}
      description={props.description}
      options={props.options}
      
  buttonStyle="round"
  hideIconList
  hideTextLabelButton
  hideTextLabelList
  buttonsList
  hideBackground
  hideCheckmark
  lightMode="system"
    />
  );
}
