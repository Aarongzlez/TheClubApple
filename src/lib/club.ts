export const club = {
  name: "Club Apple",
  phone: "(208) 529-8600",
  phoneHref: "tel:+12085298600",
  address: "2030 Jennie Lee Drive, Idaho Falls, ID 83404",
  map: "https://www.google.com/maps/search/?api=1&query=2030+Jennie+Lee+Drive+Idaho+Falls+ID+83404",
  tennisPhone: "(208) 529-0300",
  tennisPhoneHref: "tel:+12085290300",
  tennisAddress: "1710 16th St., Idaho Falls, ID 83404",
  tennisMap: "https://www.google.com/maps/search/?api=1&query=1710+16th+St+Idaho+Falls+ID+83404",
} as const;

/** Systems the club already runs. The site links to them and does not replace them. */
export const external = {
  schedule: "https://events.timely.fun/ch70d8qk/",
  gymSchedule:
    "https://calendar.google.com/calendar/embed?src=4eb7a3be40fc66f2c2dc3e8c5b4f4f29958b2e7477ddcbce500d0cf9ace754c4%40group.calendar.google.com&ctz=America%2FDenver",
  login: "https://www.ourclublogin.com/login/500135",
  appStore: "https://apps.apple.com/us/app/club-apple/id1669667371",
  googlePlay: "https://play.google.com/store/apps/details?id=com.shc.cal&hl=en_US",
  rewards: "https://leadly.club/ClubAppleRewardsJoin",
  rewardsLogin: "https://www.perkville.com/biz/9601/login/",
  careers: "https://theclubapple.com/careers",
  privacy: "https://theclubapple.com/privacy",
  offers: "https://theclubapple.com/offers",
  blog: "https://theclubapple.com/blog",
  instagram: "https://www.instagram.com/TheClubApple/",
  facebook: "https://www.facebook.com/TheClubApple",
} as const;

export const navItems = [
  { label: "Membership", href: "/memberships" },
  { label: "Classes", href: "/classes" },
  { label: "Training", href: "/training" },
  { label: "Courts", href: "/courts" },
  { label: "Family", href: "/family" },
  { label: "The club", href: "/the-club" },
] as const;

export const moreItems = [
  { label: "Aquatics", href: "/aquatics" },
  { label: "The app", href: "/app" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Hours & directions", href: "/visit" },
] as const;

export type Tone = "night" | "day";

/** Stops on the Day Dial, one per scene on the home page. */
export const stops = [
  { id: "0430", minutes: 270, label: "4:30", period: "AM" },
  { id: "0830", minutes: 510, label: "8:30", period: "AM" },
  { id: "1200", minutes: 720, label: "12:00", period: "PM" },
  { id: "1600", minutes: 960, label: "4:00", period: "PM" },
  { id: "1900", minutes: 1140, label: "7:00", period: "PM" },
  { id: "2130", minutes: 1290, label: "9:30", period: "PM" },
] as const;
