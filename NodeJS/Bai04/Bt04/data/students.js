const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'students.json');

function load() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (err) {
    return [];
  }
}

function save(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');
}

let students = load();
let nextId = students.reduce((max, s) => Math.max(max, s.id || 0), 0) + 1;

function computeAverage(s) {
  return s.regular * 0.2 + s.midterm * 0.3 + s.final * 0.5;
}

function classify(avg) {
  if (avg >= 8.5) return 'Giỏi';
  if (avg >= 7.0) return 'Khá';
  if (avg >= 5.0) return 'Trung bình';
  return 'Yếu';
}

function enrich(s) {
  const avg = computeAverage(s);
  return {
    ...s,
    average: avg,
    averageText: avg.toFixed(2),
    classification: classify(avg),
  };
}

module.exports = {
  list() {
    return students.map(enrich);
  },
  find(id) {
    const s = students.find((x) => x.id === Number(id));
    return s ? enrich(s) : null;
  },
  create(data) {
    const student = { id: nextId++, ...data };
    students.push(student);
    save(students);
    return enrich(student);
  },
  update(id, data) {
    const idx = students.findIndex((x) => x.id === Number(id));
    if (idx === -1) return null;
    students[idx] = { ...students[idx], ...data };
    save(students);
    return enrich(students[idx]);
  },
  remove(id) {
    const idx = students.findIndex((x) => x.id === Number(id));
    if (idx === -1) return false;
    students.splice(idx, 1);
    save(students);
    return true;
  },
  stats() {
    const list = students.map(enrich);
    const total = list.length;
    const avgClass =
      total === 0 ? 0 : list.reduce((sum, x) => sum + x.average, 0) / total;
    const byClass = list.reduce((acc, x) => {
      acc[x.classification] = (acc[x.classification] || 0) + 1;
      return acc;
    }, {});
    return { total, averageOfClass: avgClass.toFixed(2), byClass };
  },
};