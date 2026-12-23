/** Weekly fixtures with a fixed time on the club's own pages. The full timetable lives in the club's calendar. */
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export type Day = (typeof days)[number];

type Fixture = {
  days: readonly Day[];
  start: number;
  time: string;
  name: string;
  detail: string;
};

const at = (hours: number, minutes = 0) => hours * 60 + minutes;

const fixtures: readonly Fixture[] = [
  { days: ["Tue"], start: at(6), time: "6:00 AM", name: "Masters swim", detail: "September to May" },
  { days: ["Mon", "Wed", "Fri"], start: at(8, 30), time: "8:30 AM", name: "Stroller Strong", detail: "Outdoors Mon and Fri, gymnasium Wed" },
  { days: ["Sat"], start: at(10, 30), time: "10:30 AM", name: "Taekwondo", detail: "Ages 4 to 6" },
  { days: ["Sat"], start: at(11, 30), time: "11:30 AM", name: "Taekwondo", detail: "All ages" },
  { days: ["Mon", "Wed", "Fri"], start: at(13), time: "1:00 PM", name: "Drop-in pickleball", detail: "Gymnasium, until 3 PM" },
  { days: ["Tue", "Thu"], start: at(14), time: "2:00 PM", name: "Drop-in pickleball", detail: "Tennis facility, until 4 PM, court fee" },
  { days: ["Mon", "Wed"], start: at(16), time: "4:00 PM", name: "Sharks swim team", detail: "Until 5:30 PM" },
  { days: ["Thu"], start: at(16, 30), time: "4:30 PM", name: "Taekwondo", detail: "Second class at 5:30 PM" },
  { days: ["Tue", "Fri"], start: at(16, 45), time: "4:45 PM", name: "Taekwondo", detail: "Second class at 5:45 PM" },
  { days: ["Mon", "Wed"], start: at(17, 30), time: "5:30 PM", name: "Parent-tot swim", detail: "Ages 6 months to 2 years" },
  { days: ["Wed"], start: at(19), time: "7:00 PM", name: "Drop-in volleyball", detail: "Most Wednesdays, until 10 PM" },
  { days: ["Wed"], start: at(19, 30), time: "7:30 PM", name: "Adult swim club", detail: "Until 9 PM, free for members" },
];

export const fixturesOn = (day: Day) =>
  fixtures.filter((fixture) => fixture.days.includes(day)).sort((a, b) => a.start - b.start);
