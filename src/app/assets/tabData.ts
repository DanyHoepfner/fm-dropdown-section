import iconTodo from "./icon-todo.svg";
import iconCalender from "./icon-calendar.svg";
import iconPlanning from "./icon-planning.svg";
import iconReminders from "./icon-reminders.svg";

type TabItem = {
  id: number;
  icon: typeof iconTodo;
  text: string;
  alternative: string;
};

export const tabData: TabItem[] = [
  {
    id: 1,
    icon: iconTodo,
    text: "Todo list",
    alternative: "Todo Icon",
  },
  {
    id: 2,
    icon: iconCalender,
    text: "Calender",
    alternative: "Calendar Icon",
  },
  {
    id: 3,
    icon: iconReminders,
    text: "Reminders",
    alternative: "Reminder Icon",
  },
  {
    id: 4,
    icon: iconPlanning,
    text: "Planning",
    alternative: "Planning Icon",
  },
];
