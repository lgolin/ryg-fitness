// NEXT COURSE: the only file to edit when a new course opens.
//
// 1. Fill in the dates (year-month-day), prices and class times below.
// 2. Change "published" to true.
//
// The site works out the rest: the number of weeks, the dates in words, and
// what to say once the course has started. After the last class it goes back
// to "Next dates coming soon" on its own.

const NEXT_COURSE = {
  published: true,

  firstClass: '2027-01-11',
  lastClass: '2027-02-11',
  weeksOff: [],        // the Monday of each week with no classes, example: ['2027-02-15']

  // Single days with no classes, and the date of the make-up class ('' if there is none).
  // Leave the list empty, [], when no bank holiday falls in the course.
  // lastClass above stays the normal end of the course, without the make-up.
  bankHolidays: [
    { day: '2027-02-01', makeUp: '2027-02-15' },
  ],

  bookingLink: '',     // address of the online booking page, when there is one; empty means book on WhatsApp

  prices: [
    { name: 'Pilates', course: '€55', single: '€12' },
    { name: 'Pilates & Strength', course: '€60', single: '€13' },
    { name: 'Circuits & Mature Movers', course: '€50', single: '€11' },
  ],

  classes: [
    { name: 'Mature Movers', day: 'Thursday', time: '10:30 to 11:15 am' },
    { name: 'Total Body Circuits', day: 'Monday and Wednesday', time: '7:15 to 8:00 pm' },
    { name: 'Evening Pilates', day: 'Monday', time: '6:15 to 7:00 pm' },
    { name: 'Pilates & Strength', day: 'Wednesday', time: '6:15 to 7:00 pm' },
    { name: 'Morning Pilates', day: 'Thursday', time: '9:30 to 10:15 am' },
  ],
};
