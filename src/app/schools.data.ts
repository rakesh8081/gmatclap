// School and programme directory (blueprint v1.0, 30 Dec 2026). One record per programme; group tags can
// overlap (ISB PGP is both A5 and India). The official links are the blueprint's calendar registry: the
// school name in the tracker must open exactly this page. Dates come from /api/deadlines.php and appear
// only after staff verify them on the official page. sourceStatus: checked = checked 30 Dec 2026,
// prior = carried from the 28 Dec registry (validate intake first), recheck = manual re-check needed.

export type Region = 'USA' | 'Europe' | 'Asia' | 'India';
export type Group = 'M7' | 'S15' | 'E10' | 'A5' | 'India' | 'Other';

export interface School {
  id: string;            // stable ID, same as the deadline source in the database
  name: string;          // school name, shown as the official-calendar link
  groups: Group[];       // GMATclap browsing groups (M7 is established; the rest are editorial, not rankings)
  country: string;
  region: Region;
  kind: 'mba' | 'masters';
  programme: 'mba' | 'isb-pgp' | 'isb-pgp-yl' | 'iim-one-year' | 'mim';
  programmeLabel: string;
  website: string;
  events: string;        // "Upcoming events" link, separate from the application calendar
  deadlineSource: string;
  sourceStatus: 'checked' | 'prior' | 'recheck';
  deferred: boolean;     // accepts final-year students or recent graduates for later entry
}

export const GROUP_LABELS: Record<Group, string> = {
  M7: 'M7', S15: 'S15', E10: 'E10', A5: 'A5', India: 'India', Other: 'Other global',
};

export function schoolById(id: string): School | undefined {
  return SCHOOLS.find((s) => s.id === id);
}

export const SCHOOLS: School[] = [
  {
    "id": "alliance-manchester",
    "name": "Alliance Manchester",
    "groups": [
      "Other"
    ],
    "country": "UK",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.alliancembs.manchester.ac.uk/study/mba/full-time/",
    "events": "https://www.alliancembs.manchester.ac.uk/events/",
    "deadlineSource": "https://www.alliancembs.manchester.ac.uk/study/mba/full-time-mba/how-to-apply/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "berkeley-haas",
    "name": "Berkeley Haas",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mba.haas.berkeley.edu/",
    "events": "https://mba.haas.berkeley.edu/admissions/upcoming-events",
    "deadlineSource": "https://mba.haas.berkeley.edu/admissions",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "cambridge-judge",
    "name": "Cambridge Judge",
    "groups": [
      "E10"
    ],
    "country": "UK",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.jbs.cam.ac.uk/masters-degrees/mba/",
    "events": "",
    "deadlineSource": "https://www.jbs.cam.ac.uk/masters-degrees/mba/apply/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "carnegie-mellon-tepper",
    "name": "Carnegie Mellon Tepper",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.cmu.edu/tepper/programs/mba/",
    "events": "https://www.cmu.edu/tepper/programs/mba/admissions/attend-admissions-events/index.html",
    "deadlineSource": "https://www.cmu.edu/tepper/programs/mba/full-time",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "ceibs",
    "name": "CEIBS",
    "groups": [
      "A5"
    ],
    "country": "China",
    "region": "Asia",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.ceibs.edu/",
    "events": "",
    "deadlineSource": "https://www.ceibs.edu/mba/application",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "chicago-booth",
    "name": "Chicago Booth",
    "groups": [
      "M7"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.chicagobooth.edu/mba/full-time",
    "events": "https://www.chicagobooth.edu/mba/full-time/admissions/events",
    "deadlineSource": "https://www.chicagobooth.edu/mba/full-time/admissions/how-to-apply",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "columbia-business-school",
    "name": "Columbia Business School",
    "groups": [
      "M7"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://academics.business.columbia.edu/mba",
    "events": "https://academics.gsb.columbia.edu/emba/admissions/events",
    "deadlineSource": "https://academics.business.columbia.edu/admissions/mba/options-deadlines",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "cornell-johnson",
    "name": "Cornell Johnson",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Two-Year MBA",
    "website": "https://www.johnson.cornell.edu/programs/full-time-mba/",
    "events": "https://www.johnson.cornell.edu/programs/full-time-mba/admissions/events/",
    "deadlineSource": "https://business.cornell.edu/admissions/graduate/mba/application-guide/important-dates/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "dartmouth-tuck",
    "name": "Dartmouth Tuck",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.tuck.dartmouth.edu/admissions/applying-to-tuck",
    "events": "https://www.tuck.dartmouth.edu/admissions/events",
    "deadlineSource": "https://tuck.dartmouth.edu/admissions/applying-to-tuck",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "duke-fuqua",
    "name": "Duke Fuqua",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Daytime MBA",
    "website": "https://www.fuqua.duke.edu/programs/daytime-mba",
    "events": "https://www.fuqua.duke.edu/virtual-events#!/",
    "deadlineSource": "https://www.fuqua.duke.edu/programs/daytime-mba/admissions-facts-dates",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "emory-goizueta",
    "name": "Emory Goizueta",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Two-Year MBA",
    "website": "https://goizueta.emory.edu/full-time-mba/two-year-mba/admissions",
    "events": "https://goizueta.emory.edu/engagement/full-time-mba-events",
    "deadlineSource": "https://goizueta.emory.edu/full-time-mba/two-year-mba/admissions/application",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "esade",
    "name": "Esade",
    "groups": [
      "E10"
    ],
    "country": "Spain",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.esade.edu/mba/en/programmes/full-time-mba",
    "events": "https://www.esade.edu/mba/en/programmes/full-time-mba/admissions/upcoming-mba-admission-events",
    "deadlineSource": "https://esade.edu/mba/en/programmes/full-time-mba/admissions",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "essec-mim",
    "name": "ESSEC",
    "groups": [],
    "country": "France",
    "region": "Europe",
    "kind": "masters",
    "programme": "mim",
    "programmeLabel": "Master in Management",
    "website": "https://www.essec.edu/",
    "events": "",
    "deadlineSource": "https://www.essec.edu/en/program/master-in-management-admission-with-degree/",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "georgetown-mcdonough",
    "name": "Georgetown McDonough",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://msb.georgetown.edu/mba/",
    "events": "https://www.georgetown.edu/events/calendar/mba/",
    "deadlineSource": "https://msb.georgetown.edu/mba/application-components/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "harvard-business-school",
    "name": "Harvard Business School",
    "groups": [
      "M7"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.hbs.edu/mba/Pages/default.aspx",
    "events": "https://www.hbs.edu/mba/admissions/admissions-events/Pages/default.aspx",
    "deadlineSource": "https://www.hbs.edu/mba/admissions/application-dates",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "hec-paris",
    "name": "HEC Paris",
    "groups": [
      "E10"
    ],
    "country": "France",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.hec.edu/en/mba-programs/mba",
    "events": "https://www.hec.edu/en/overview",
    "deadlineSource": "https://www.hec.edu/en/mba-executive-mba/mba/admissions/application-deadlines",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "hec-paris-mim",
    "name": "HEC Paris",
    "groups": [],
    "country": "France",
    "region": "Europe",
    "kind": "masters",
    "programme": "mim",
    "programmeLabel": "Master in Management",
    "website": "https://www.hec.edu/",
    "events": "",
    "deadlineSource": "https://www.hec.edu/en/master-s-programs/master-management/admissions",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "hkust",
    "name": "HKUST",
    "groups": [
      "A5"
    ],
    "country": "Hong Kong",
    "region": "Asia",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mba.hkust.edu.hk/ftmba/modes-and-schedule",
    "events": "https://mba.hkust.edu.hk/events",
    "deadlineSource": "https://mba.hkust.edu.hk/admissions/deadline",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "iese-business-school",
    "name": "IESE Business School",
    "groups": [
      "E10"
    ],
    "country": "Spain",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.iese.edu/mba/",
    "events": "https://www.iese.edu/search/events/",
    "deadlineSource": "https://www.iese.edu/mba/admissions-fees/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "iim-ahmedabad-pgpx",
    "name": "IIM Ahmedabad",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "MBA-PGPX",
    "website": "https://www.iima.ac.in/",
    "events": "",
    "deadlineSource": "https://www.iima.ac.in/academics/MBA-PGPX/about-program",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "iim-bangalore-epgp",
    "name": "IIM Bangalore",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "EPGP",
    "website": "https://www.iimb.ac.in/",
    "events": "",
    "deadlineSource": "https://www.iimb.ac.in/admissions/epgp-admissions/important-date",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "iim-calcutta-mbaex",
    "name": "IIM Calcutta",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "MBAEx",
    "website": "https://www.iimcal.ac.in/",
    "events": "",
    "deadlineSource": "https://www.iimcal.ac.in/programs/pgpex/admissions/admission-schedule",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "iim-indore-epgp",
    "name": "IIM Indore",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "EPGP",
    "website": "https://iimidr.ac.in/",
    "events": "",
    "deadlineSource": "https://iimidr.ac.in/programmes/academic-programmes/executive-post-graduate-programme-in-management-epgp/admissions/",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "iim-kozhikode-pgpbl",
    "name": "IIM Kozhikode",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "PGP-BL",
    "website": "https://www.iimk.ac.in/",
    "events": "",
    "deadlineSource": "https://www.iimk.ac.in/academic-programmes/Post-Graduate-Programme-in-Business-Leadership/admission-pgpbl",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "iim-lucknow-ipmx",
    "name": "IIM Lucknow",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "IPMX",
    "website": "https://www.iiml.ac.in/",
    "events": "",
    "deadlineSource": "https://www.iiml.ac.in/ipmx",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "iim-mumbai-pgpex",
    "name": "IIM Mumbai",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "MBA-PGPEx",
    "website": "https://iimmumbai.ac.in/",
    "events": "",
    "deadlineSource": "https://iimmumbai.ac.in/admission-mba-pgpex/about_program",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "imd",
    "name": "IMD",
    "groups": [
      "E10"
    ],
    "country": "Switzerland",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.imd.org/degree/mba/",
    "events": "https://www.imd.org/degree/mba/events/events/",
    "deadlineSource": "https://www.imd.org/degree/mba/admissions/admission-process/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "imperial-business-school",
    "name": "Imperial Business School",
    "groups": [
      "E10"
    ],
    "country": "UK",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.imperial.ac.uk/business-school/mba/full-time-mba/",
    "events": "https://www.imperial.ac.uk/business-school/programmes/meet-us/",
    "deadlineSource": "https://www.imperial.ac.uk/business-school/study/mba/full-time-mba/",
    "sourceStatus": "recheck",
    "deferred": false
  },
  {
    "id": "indian-school-of-business",
    "name": "Indian School of Business",
    "groups": [
      "A5",
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "isb-pgp",
    "programmeLabel": "PGP",
    "website": "https://www.isb.edu/en/study-isb/post-graduate-programmes/pgp-management.html",
    "events": "https://www.isb.edu/en/study-isb/post-graduate-programmes/pgp-management/Admissions-Events.html",
    "deadlineSource": "https://www.isb.edu/programmes/post-graduate-programmes/pgp-in-management/application-deadlines",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "isb-pgp-yl",
    "name": "Indian School of Business",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "isb-pgp-yl",
    "programmeLabel": "PGP YL",
    "website": "https://www.isb.edu/",
    "events": "",
    "deadlineSource": "https://www.isb.edu/programmes/post-graduate-programmes/pgp-yl/application-deadlines",
    "sourceStatus": "checked",
    "deferred": true
  },
  {
    "id": "insead",
    "name": "INSEAD",
    "groups": [
      "E10"
    ],
    "country": "France / Singapore",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.insead.edu/master-programmes/master-business-administration",
    "events": "https://www.insead.edu/events/listing?field_categories%5B0%5D=master_programmes&field_event_programme%5B0%5D=mba&end_value_1_1=1",
    "deadlineSource": "https://www.insead.edu/master-programmes/master-business-administration/admissions",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "london-business-school",
    "name": "London Business School",
    "groups": [
      "E10"
    ],
    "country": "UK",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.london.edu/masters-degrees/mba",
    "events": "https://www.london.edu/masters-degrees/mba/information-events",
    "deadlineSource": "https://www.london.edu/masters-degrees/mba/apply#application-calendar",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "lbs-mim",
    "name": "London Business School",
    "groups": [],
    "country": "UK",
    "region": "Europe",
    "kind": "masters",
    "programme": "mim",
    "programmeLabel": "Master in Management",
    "website": "https://www.london.edu/",
    "events": "",
    "deadlineSource": "https://www.london.edu/masters-degrees/masters-in-management/apply",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "michigan-ross",
    "name": "Michigan Ross",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://michiganross.umich.edu/",
    "events": "",
    "deadlineSource": "https://michiganross.umich.edu/graduate/full-time-mba/admissions",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "mit-sloan",
    "name": "MIT Sloan",
    "groups": [
      "M7"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mitsloan.mit.edu/mba/introduce-yourself",
    "events": "https://mitsloan.mit.edu/events",
    "deadlineSource": "https://mitsloan.mit.edu/mba/admissions/how-to-apply",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "nanyang-business-school",
    "name": "Nanyang Business School",
    "groups": [
      "A5"
    ],
    "country": "Singapore",
    "region": "Asia",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Nanyang MBA",
    "website": "https://www.ntu.edu.sg/business/admissions/graduate-studies/nanyang-mba/admissions",
    "events": "https://www.ntu.edu.sg/business/news-events/events",
    "deadlineSource": "https://www.ntu.edu.sg/business/admissions/graduate-studies/nanyang-mba/admissions",
    "sourceStatus": "recheck",
    "deferred": false
  },
  {
    "id": "northwestern-kellogg",
    "name": "Northwestern Kellogg",
    "groups": [
      "M7"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.kellogg.northwestern.edu/programs/full-time-mba.aspx",
    "events": "https://admissions.kellogg.northwestern.edu/portal/admissions-events?program=ft",
    "deadlineSource": "https://kellogg.northwestern.edu/admissions/ft-admissions/ft-how-to-apply/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "nus-business-school",
    "name": "NUS Business School",
    "groups": [
      "A5"
    ],
    "country": "Singapore",
    "region": "Asia",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mba.nus.edu.sg/",
    "events": "https://mba.nus.edu.sg/event/",
    "deadlineSource": "https://mba.nus.edu.sg/admissions-and-funding/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "nyu-stern",
    "name": "NYU Stern",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.stern.nyu.edu/programs-admissions/mba-programs",
    "events": "https://apply.stern.nyu.edu/portal/tech_events",
    "deadlineSource": "https://www.stern.nyu.edu/programs-admissions/full-time-mba/admissions/deadlines",
    "sourceStatus": "recheck",
    "deferred": false
  },
  {
    "id": "oxford-sa-d",
    "name": "Oxford Saïd",
    "groups": [
      "E10"
    ],
    "country": "UK",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.sbs.ox.ac.uk/programmes/mbas/oxford-mba",
    "events": "https://www.sbs.ox.ac.uk/events",
    "deadlineSource": "https://www.sbs.ox.ac.uk/programmes/mbas/oxford-mba/how-apply",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "sda-bocconi",
    "name": "SDA Bocconi",
    "groups": [
      "E10"
    ],
    "country": "Italy",
    "region": "Europe",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.sdabocconi.it/en/mba-executive-mba/full-time-mba",
    "events": "https://www.sdabocconi.it/en/program-events",
    "deadlineSource": "https://www.sdabocconi.it/en/mba-executive-mba/full-time-mba/admissions/admission-deadlines/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "spjimr-pgpm",
    "name": "SPJIMR",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "PGPM",
    "website": "https://www.spjimr.org/",
    "events": "",
    "deadlineSource": "https://www.spjimr.org/course/post-graduate-programme-in-management-pgpm/admissions/",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "stanford-gsb",
    "name": "Stanford GSB",
    "groups": [
      "M7"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.gsb.stanford.edu/programs/mba",
    "events": "https://www.gsb.stanford.edu/programs/mba/admission/events/schedule",
    "deadlineSource": "https://www.gsb.stanford.edu/programs/mba/admission/deadlines",
    "sourceStatus": "recheck",
    "deferred": false
  },
  {
    "id": "texas-mccombs",
    "name": "Texas McCombs",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.mccombs.utexas.edu/graduate/mba/full-time-mba/",
    "events": "https://www.mccombs.utexas.edu/graduate/mba/full-time-mba/admissions/admissions-events/",
    "deadlineSource": "https://www.mccombs.utexas.edu/graduate/mba/full-time-mba/admissions/application-process/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "ucla-anderson",
    "name": "UCLA Anderson",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.anderson.ucla.edu/degrees/full-time-mba",
    "events": "https://www.anderson.ucla.edu/degrees/full-time-mba/admissions/events",
    "deadlineSource": "https://www.anderson.ucla.edu/degrees/full-time-mba/admissions",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "unc-kenan-flagler",
    "name": "UNC Kenan-Flagler",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.kenan-flagler.unc.edu/programs/mba/",
    "events": "https://www.kenan-flagler.unc.edu/programs/mba/full-time-mba/events/",
    "deadlineSource": "https://www.kenan-flagler.unc.edu/programs/mba/full-time-mba/admissions/requirements-deadlines/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "usc-marshall",
    "name": "USC Marshall",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.marshall.usc.edu/programs/graduate-programs/mba-programs/full-time-mba",
    "events": "https://www.marshall.usc.edu/news-events/usc-marshall-events",
    "deadlineSource": "https://www.marshall.usc.edu/programs/graduate-programs/mba-programs/full-time-mba/admissions",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "vanderbilt-owen",
    "name": "Vanderbilt Owen",
    "groups": [
      "Other"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://business.vanderbilt.edu/mba/",
    "events": "https://events.vanderbilt.edu/business/",
    "deadlineSource": "https://business.vanderbilt.edu/mba/admissions/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "virginia-darden",
    "name": "Virginia Darden",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.darden.virginia.edu/mba",
    "events": "https://www.darden.virginia.edu/mba/events",
    "deadlineSource": "https://www.darden.virginia.edu/mba/admissions/apply/deadlines",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "washington-foster",
    "name": "Washington Foster",
    "groups": [
      "Other"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://foster.uw.edu/academics/degree-programs/full-time-mba/",
    "events": "https://foster.uw.edu/academics/degree-programs/full-time-mba/admissions/events/",
    "deadlineSource": "https://foster.uw.edu/academics/degree-programs/full-time-mba/admissions/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "washu-olin",
    "name": "WashU Olin",
    "groups": [
      "Other"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://olin.wustl.edu/programs/mbas/full-time-mba/index.php",
    "events": "https://olin.wustl.edu/about/events/index.php",
    "deadlineSource": "https://olin.washu.edu/programs/mbas/full-time-mba/apply.php",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "wharton",
    "name": "Wharton",
    "groups": [
      "M7"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mba.wharton.upenn.edu/",
    "events": "https://mba.wharton.upenn.edu/events/",
    "deadlineSource": "https://mba.wharton.upenn.edu/application-timeline-deadlines/",
    "sourceStatus": "prior",
    "deferred": false
  },
  {
    "id": "xlri-pgdm-gm",
    "name": "XLRI",
    "groups": [
      "India"
    ],
    "country": "India",
    "region": "India",
    "kind": "mba",
    "programme": "iim-one-year",
    "programmeLabel": "PGDM (GM)",
    "website": "https://www.xlri.ac.in/",
    "events": "",
    "deadlineSource": "https://www.xlri.ac.in/academic-programmes/admission-procedure/overview/xat",
    "sourceStatus": "checked",
    "deferred": false
  },
  {
    "id": "yale-som",
    "name": "Yale SOM",
    "groups": [
      "S15"
    ],
    "country": "USA",
    "region": "USA",
    "kind": "mba",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://som.yale.edu/programs/mba/admissions",
    "events": "https://som.yale.edu/programs/mba/admissions/mba-admissions-events",
    "deadlineSource": "https://som.yale.edu/programs/mba/admissions",
    "sourceStatus": "prior",
    "deferred": false
  }
];
