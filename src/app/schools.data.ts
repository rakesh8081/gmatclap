// Business school directory (Release 1). One record per school; deadlines come from /api/deadlines.php,
// which only returns dates staff have verified on the official page. The official links below are the
// 39 sources in GMATclap_MBA_Deadline_Sources.json (28 Dec 2026). "events" keeps the old page's event links.
// Masters programmes need their own verified sources before they are listed here (see programme pages).

export type Region = 'USA' | 'Europe' | 'Asia' | 'India';

export interface School {
  id: string;            // stable ID, same as the deadline source file
  name: string;
  group: string;         // M7, S10, E7, A5 as on the old page, or ''
  country: string;
  region: Region;
  programme: 'mba' | 'isb-pgp';
  programmeLabel: string;
  website: string;
  events: string;        // "Upcoming events" link (separate from deadlines)
  deadlineSource: string;
}

export const SCHOOLS: School[] = [
  {
    "id": "alliance-manchester",
    "name": "Alliance Manchester",
    "group": "",
    "country": "UK",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.alliancembs.manchester.ac.uk/study/mba/full-time/",
    "events": "https://www.alliancembs.manchester.ac.uk/events/",
    "deadlineSource": "https://www.alliancembs.manchester.ac.uk/study/mba/full-time-mba/how-to-apply/"
  },
  {
    "id": "berkeley-haas",
    "name": "Berkeley Haas",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mba.haas.berkeley.edu/",
    "events": "https://mba.haas.berkeley.edu/admissions/upcoming-events",
    "deadlineSource": "https://mba.haas.berkeley.edu/admissions"
  },
  {
    "id": "cambridge-judge",
    "name": "Cambridge Judge",
    "group": "E7",
    "country": "UK",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.jbs.cam.ac.uk/masters-degrees/mba/",
    "events": "",
    "deadlineSource": "https://www.jbs.cam.ac.uk/masters-degrees/mba/apply/"
  },
  {
    "id": "carnegie-mellon-tepper",
    "name": "Carnegie Mellon Tepper",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.cmu.edu/tepper/programs/mba/",
    "events": "https://www.cmu.edu/tepper/programs/mba/admissions/attend-admissions-events/index.html",
    "deadlineSource": "https://www.cmu.edu/tepper/programs/mba/full-time"
  },
  {
    "id": "chicago-booth",
    "name": "Chicago Booth",
    "group": "M7",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.chicagobooth.edu/mba/full-time",
    "events": "https://www.chicagobooth.edu/mba/full-time/admissions/events",
    "deadlineSource": "https://www.chicagobooth.edu/mba/full-time/admissions/how-to-apply"
  },
  {
    "id": "columbia-business-school",
    "name": "Columbia Business School",
    "group": "M7",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://academics.business.columbia.edu/mba",
    "events": "https://academics.gsb.columbia.edu/emba/admissions/events",
    "deadlineSource": "https://academics.business.columbia.edu/admissions/mba/options-deadlines"
  },
  {
    "id": "cornell-johnson",
    "name": "Cornell Johnson",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Two-Year MBA",
    "website": "https://www.johnson.cornell.edu/programs/full-time-mba/",
    "events": "https://www.johnson.cornell.edu/programs/full-time-mba/admissions/events/",
    "deadlineSource": "https://business.cornell.edu/admissions/graduate/mba/application-guide/important-dates/"
  },
  {
    "id": "dartmouth-tuck",
    "name": "Dartmouth Tuck",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.tuck.dartmouth.edu/admissions/applying-to-tuck",
    "events": "https://www.tuck.dartmouth.edu/admissions/events",
    "deadlineSource": "https://tuck.dartmouth.edu/admissions/applying-to-tuck"
  },
  {
    "id": "duke-fuqua",
    "name": "Duke Fuqua",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Daytime MBA",
    "website": "https://www.fuqua.duke.edu/programs/daytime-mba",
    "events": "https://www.fuqua.duke.edu/virtual-events#!/",
    "deadlineSource": "https://www.fuqua.duke.edu/programs/daytime-mba/admissions-facts-dates"
  },
  {
    "id": "emory-goizueta",
    "name": "Emory Goizueta",
    "group": "",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Two-Year MBA",
    "website": "https://goizueta.emory.edu/full-time-mba/two-year-mba/admissions",
    "events": "https://goizueta.emory.edu/engagement/full-time-mba-events",
    "deadlineSource": "https://goizueta.emory.edu/full-time-mba/two-year-mba/admissions/application"
  },
  {
    "id": "esade",
    "name": "Esade",
    "group": "",
    "country": "Spain",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.esade.edu/mba/en/programmes/full-time-mba",
    "events": "https://www.esade.edu/mba/en/programmes/full-time-mba/admissions/upcoming-mba-admission-events",
    "deadlineSource": "https://esade.edu/mba/en/programmes/full-time-mba/admissions"
  },
  {
    "id": "georgetown-mcdonough",
    "name": "Georgetown McDonough",
    "group": "",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://msb.georgetown.edu/mba/",
    "events": "https://www.georgetown.edu/events/calendar/mba/",
    "deadlineSource": "https://msb.georgetown.edu/mba/application-components/"
  },
  {
    "id": "hec-paris",
    "name": "HEC Paris",
    "group": "E7",
    "country": "France",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.hec.edu/en/mba-programs/mba",
    "events": "https://www.hec.edu/en/overview",
    "deadlineSource": "https://www.hec.edu/en/mba-executive-mba/mba/admissions/application-deadlines"
  },
  {
    "id": "hkust",
    "name": "HKUST",
    "group": "A5",
    "country": "Hong Kong",
    "region": "Asia",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mba.hkust.edu.hk/ftmba/modes-and-schedule",
    "events": "https://mba.hkust.edu.hk/events",
    "deadlineSource": "https://mba.hkust.edu.hk/admissions/deadline"
  },
  {
    "id": "harvard-business-school",
    "name": "Harvard Business School",
    "group": "M7",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.hbs.edu/mba/Pages/default.aspx",
    "events": "https://www.hbs.edu/mba/admissions/admissions-events/Pages/default.aspx",
    "deadlineSource": "https://www.hbs.edu/mba/admissions/application-dates"
  },
  {
    "id": "iese-business-school",
    "name": "IESE Business School",
    "group": "E7",
    "country": "Spain",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.iese.edu/mba/",
    "events": "https://www.iese.edu/search/events/",
    "deadlineSource": "https://www.iese.edu/mba/admissions-fees/"
  },
  {
    "id": "imd",
    "name": "IMD",
    "group": "E7",
    "country": "Switzerland",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.imd.org/degree/mba/",
    "events": "https://www.imd.org/degree/mba/events/events/",
    "deadlineSource": "https://www.imd.org/degree/mba/admissions/admission-process/"
  },
  {
    "id": "insead",
    "name": "INSEAD",
    "group": "E7",
    "country": "France / Singapore",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.insead.edu/master-programmes/master-business-administration",
    "events": "https://www.insead.edu/events/listing?field_categories%5B0%5D=master_programmes&field_event_programme%5B0%5D=mba&end_value_1_1=1",
    "deadlineSource": "https://www.insead.edu/master-programmes/master-business-administration/admissions"
  },
  {
    "id": "imperial-business-school",
    "name": "Imperial Business School",
    "group": "",
    "country": "UK",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.imperial.ac.uk/business-school/mba/full-time-mba/",
    "events": "https://www.imperial.ac.uk/business-school/programmes/meet-us/",
    "deadlineSource": "https://www.imperial.ac.uk/business-school/study/mba/full-time-mba/"
  },
  {
    "id": "indian-school-of-business",
    "name": "Indian School of Business",
    "group": "A5",
    "country": "India",
    "region": "India",
    "programme": "isb-pgp",
    "programmeLabel": "PGP",
    "website": "https://www.isb.edu/en/study-isb/post-graduate-programmes/pgp-management.html",
    "events": "https://www.isb.edu/en/study-isb/post-graduate-programmes/pgp-management/Admissions-Events.html",
    "deadlineSource": "https://www.isb.edu/programmes/post-graduate-programmes/pgp-in-management/application-deadlines"
  },
  {
    "id": "london-business-school",
    "name": "London Business School",
    "group": "E7",
    "country": "UK",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.london.edu/masters-degrees/mba",
    "events": "https://www.london.edu/masters-degrees/mba/information-events",
    "deadlineSource": "https://www.london.edu/masters-degrees/mba/apply"
  },
  {
    "id": "mit-sloan",
    "name": "MIT Sloan",
    "group": "M7",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mitsloan.mit.edu/mba/introduce-yourself",
    "events": "https://mitsloan.mit.edu/events",
    "deadlineSource": "https://mitsloan.mit.edu/mba/admissions/how-to-apply"
  },
  {
    "id": "nus-business-school",
    "name": "NUS Business School",
    "group": "A5",
    "country": "Singapore",
    "region": "Asia",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mba.nus.edu.sg/",
    "events": "https://mba.nus.edu.sg/event/",
    "deadlineSource": "https://mba.nus.edu.sg/admissions-and-funding/"
  },
  {
    "id": "nyu-stern",
    "name": "NYU Stern",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.stern.nyu.edu/programs-admissions/mba-programs",
    "events": "https://apply.stern.nyu.edu/portal/tech_events",
    "deadlineSource": "https://www.stern.nyu.edu/programs-admissions/full-time-mba/admissions/deadlines"
  },
  {
    "id": "nanyang-business-school",
    "name": "Nanyang Business School",
    "group": "A5",
    "country": "Singapore",
    "region": "Asia",
    "programme": "mba",
    "programmeLabel": "Nanyang MBA",
    "website": "https://www.ntu.edu.sg/business/admissions/graduate-studies/nanyang-mba/admissions",
    "events": "https://www.ntu.edu.sg/business/news-events/events",
    "deadlineSource": "https://www.ntu.edu.sg/business/admissions/graduate-studies/nanyang-mba/admissions"
  },
  {
    "id": "northwestern-kellogg",
    "name": "Northwestern Kellogg",
    "group": "M7",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.kellogg.northwestern.edu/programs/full-time-mba.aspx",
    "events": "https://admissions.kellogg.northwestern.edu/portal/admissions-events?program=ft",
    "deadlineSource": "https://kellogg.northwestern.edu/admissions/ft-admissions/ft-how-to-apply/"
  },
  {
    "id": "oxford-sa-d",
    "name": "Oxford Saïd",
    "group": "E7",
    "country": "UK",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.sbs.ox.ac.uk/programmes/mbas/oxford-mba",
    "events": "https://www.sbs.ox.ac.uk/events",
    "deadlineSource": "https://www.sbs.ox.ac.uk/programmes/mbas/oxford-mba/how-apply"
  },
  {
    "id": "sda-bocconi",
    "name": "SDA Bocconi",
    "group": "",
    "country": "Italy",
    "region": "Europe",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.sdabocconi.it/en/mba-executive-mba/full-time-mba",
    "events": "https://www.sdabocconi.it/en/program-events",
    "deadlineSource": "https://www.sdabocconi.it/en/mba-executive-mba/full-time-mba/admissions/admission-deadlines/"
  },
  {
    "id": "stanford-gsb",
    "name": "Stanford GSB",
    "group": "M7",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.gsb.stanford.edu/programs/mba",
    "events": "https://www.gsb.stanford.edu/programs/mba/admission/events/schedule",
    "deadlineSource": "https://www.gsb.stanford.edu/programs/mba/admission/deadlines"
  },
  {
    "id": "texas-mccombs",
    "name": "Texas McCombs",
    "group": "",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.mccombs.utexas.edu/graduate/mba/full-time-mba/",
    "events": "https://www.mccombs.utexas.edu/graduate/mba/full-time-mba/admissions/admissions-events/",
    "deadlineSource": "https://www.mccombs.utexas.edu/graduate/mba/full-time-mba/admissions/application-process/"
  },
  {
    "id": "ucla-anderson",
    "name": "UCLA Anderson",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.anderson.ucla.edu/degrees/full-time-mba",
    "events": "https://www.anderson.ucla.edu/degrees/full-time-mba/admissions/events",
    "deadlineSource": "https://www.anderson.ucla.edu/degrees/full-time-mba/admissions"
  },
  {
    "id": "unc-kenan-flagler",
    "name": "UNC Kenan-Flagler",
    "group": "",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.kenan-flagler.unc.edu/programs/mba/",
    "events": "https://www.kenan-flagler.unc.edu/programs/mba/full-time-mba/events/",
    "deadlineSource": "https://www.kenan-flagler.unc.edu/programs/mba/full-time-mba/admissions/requirements-deadlines/"
  },
  {
    "id": "usc-marshall",
    "name": "USC Marshall",
    "group": "",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.marshall.usc.edu/programs/graduate-programs/mba-programs/full-time-mba",
    "events": "https://www.marshall.usc.edu/news-events/usc-marshall-events",
    "deadlineSource": "https://www.marshall.usc.edu/programs/graduate-programs/mba-programs/full-time-mba/admissions"
  },
  {
    "id": "vanderbilt-owen",
    "name": "Vanderbilt Owen",
    "group": "",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://business.vanderbilt.edu/mba/",
    "events": "https://events.vanderbilt.edu/business/",
    "deadlineSource": "https://business.vanderbilt.edu/mba/admissions/"
  },
  {
    "id": "virginia-darden",
    "name": "Virginia Darden",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://www.darden.virginia.edu/mba",
    "events": "https://www.darden.virginia.edu/mba/events",
    "deadlineSource": "https://www.darden.virginia.edu/mba/admissions/apply/deadlines"
  },
  {
    "id": "washu-olin",
    "name": "WashU Olin",
    "group": "",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://olin.wustl.edu/programs/mbas/full-time-mba/index.php",
    "events": "https://olin.wustl.edu/about/events/index.php",
    "deadlineSource": "https://olin.washu.edu/programs/mbas/full-time-mba/apply.php"
  },
  {
    "id": "washington-foster",
    "name": "Washington Foster",
    "group": "",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://foster.uw.edu/academics/degree-programs/full-time-mba/",
    "events": "https://foster.uw.edu/academics/degree-programs/full-time-mba/admissions/events/",
    "deadlineSource": "https://foster.uw.edu/academics/degree-programs/full-time-mba/admissions/"
  },
  {
    "id": "wharton",
    "name": "Wharton",
    "group": "M7",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://mba.wharton.upenn.edu/",
    "events": "https://mba.wharton.upenn.edu/events/",
    "deadlineSource": "https://mba.wharton.upenn.edu/application-timeline-deadlines/"
  },
  {
    "id": "yale-som",
    "name": "Yale SOM",
    "group": "S10",
    "country": "USA",
    "region": "USA",
    "programme": "mba",
    "programmeLabel": "Full-time MBA",
    "website": "https://som.yale.edu/programs/mba/admissions",
    "events": "https://som.yale.edu/programs/mba/admissions/mba-admissions-events",
    "deadlineSource": "https://som.yale.edu/programs/mba/admissions"
  }
];
