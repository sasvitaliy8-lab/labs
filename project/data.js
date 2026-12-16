const TIMES = [
  '08:30-10:05',
  '10:25-12:00',
  '12:20-13:55',
  '14:15-15:50',
  '16:10-17:45',
  '18:30-20:05',
];

const DAYS = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', "П'ятниця", 'Субота'];

const TYPES = {
  lec: 'Лекція',
  prac: 'Практика',
  lab: 'Лабораторна',
};

const SEMESTER_START = '2026-09-01';

const DEFAULT_SUBJECTS = [
  { id: 1, name: 'Алгоритми та структури даних' },
  { id: 2, name: 'Математичний аналіз' },
  { id: 3, name: 'Основи програмування' },
  { id: 4, name: "Комп'ютерна дискретна математика" },
  { id: 5, name: 'Лінійна алгебра та аналітична геометрія' },
  { id: 6, name: 'Англійська мова' },
  { id: 7, name: 'Історико-філософські засади суспільного розвитку' },
];

const DEFAULT_LESSONS = [
  { id: 1, subject: 7, day: 1, num: 1, week: 2, type: 'lec', teacher: 'Костилєва Світлана Олександрівна' },
  { id: 2, subject: 3, day: 1, num: 2, week: 0, type: 'lec', teacher: 'Коренко Дмитро Володимирович' },
  { id: 3, subject: 2, day: 1, num: 3, week: 0, type: 'lec', teacher: 'Голіченко Ірина Ігорівна' },
  { id: 4, subject: 7, day: 2, num: 2, week: 1, type: 'prac', teacher: 'Тоноян Армен Араікович' },
  { id: 5, subject: 1, day: 3, num: 1, week: 0, type: 'lec', teacher: 'Сергієнко Анатолій Михайлович' },
  { id: 6, subject: 4, day: 3, num: 2, week: 0, type: 'lec', teacher: 'Сергієнко Анатолій Михайлович' },
  { id: 7, subject: 5, day: 3, num: 3, week: 0, type: 'lec', teacher: 'Юрчук Василь Миколайович' },
  { id: 8, subject: 2, day: 4, num: 1, week: 0, type: 'prac', teacher: 'Дрозд Вячеслав Володимирович' },
  { id: 9, subject: 3, day: 4, num: 2, week: 0, type: 'lab', teacher: 'Туганських Олександр Антонович' },
  { id: 10, subject: 1, day: 4, num: 3, week: 1, type: 'lab', teacher: 'Череватенко Олексій Володимирович' },
  { id: 11, subject: 6, day: 4, num: 3, week: 2, type: 'prac', teacher: 'Волкова Світлана Геннадіївна' },
];
