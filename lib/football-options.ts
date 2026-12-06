/** The fixed choices of the football profile. They match App\Support\FootballOptions on the API. */

export const POSITIONS = ["Goalkeeper", "Right back", "Centre back", "Left back", "Defensive midfielder", "Central midfielder", "Attacking midfielder", "Right winger", "Left winger", "Second striker", "Striker"];

export const AVAILABILITY = [
  { value: "immediate", label: "Immediately" },
  { value: "one_week", label: "Within 1 week" },
  { value: "two_weeks", label: "Within 2 weeks" },
  { value: "one_month", label: "Within 1 month" },
];

export const availabilityLabel = (value: string | null | undefined) => AVAILABILITY.find((item) => item.value === value)?.label ?? value ?? "";

export const CATEGORIES = ["Category 1", "Category 2", "Category 3", "Category 4", "Professional club", "Non-league", "Grassroots", "School or college", "International academy", "Other"];

export const AGE_GROUPS = ["U9", "U10", "U11", "U12", "U13", "U14", "U15", "U16", "U17", "U18", "U19", "U21", "U23", "First team", "Senior"];

export const MAX_POSITIONS_PER_CLUB = 3;

const REGIONS =
  "AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE US UY UZ VU VA VE VN YE ZM ZW".split(" ");

const HOME_NATIONS: Record<string, string> = { England: "gb-eng", Scotland: "gb-sct", Wales: "gb-wls", "Northern Ireland": "gb-nir" };

/** Nationalities as country names in letter order. The four home nations are listed in their own right, in place of the United Kingdom. */
export function countryNames(): string[] {
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  const list = REGIONS.map((code) => names.of(code) ?? code).filter((name) => name !== "United Kingdom");
  return [...list, ...Object.keys(HOME_NATIONS)].sort((a, b) => a.localeCompare(b));
}


/** The flag-icons code for a country name from countryNames(), or null when none matches. */
export function flagCode(name: string): string | null {
  if (HOME_NATIONS[name]) return HOME_NATIONS[name];
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  const code = REGIONS.find((region) => names.of(region) === name);
  return code ? code.toLowerCase() : null;
}
